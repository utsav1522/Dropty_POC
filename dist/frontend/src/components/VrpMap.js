"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = VrpMap;
const react_1 = require("react");
const config_js_1 = __importDefault(require("@arcgis/core/config.js"));
const Map_js_1 = __importDefault(require("@arcgis/core/Map.js"));
const MapView_js_1 = __importDefault(require("@arcgis/core/views/MapView.js"));
const GraphicsLayer_js_1 = __importDefault(require("@arcgis/core/layers/GraphicsLayer.js"));
const Graphic_js_1 = __importDefault(require("@arcgis/core/Graphic.js"));
const Point_js_1 = __importDefault(require("@arcgis/core/geometry/Point.js"));
const Polyline_js_1 = __importDefault(require("@arcgis/core/geometry/Polyline.js"));
const SimpleMarkerSymbol_js_1 = __importDefault(require("@arcgis/core/symbols/SimpleMarkerSymbol.js"));
const SimpleLineSymbol_js_1 = __importDefault(require("@arcgis/core/symbols/SimpleLineSymbol.js"));
const TextSymbol_js_1 = __importDefault(require("@arcgis/core/symbols/TextSymbol.js"));
const PopupTemplate_js_1 = __importDefault(require("@arcgis/core/PopupTemplate.js"));
require("@arcgis/core/assets/esri/themes/dark/main.css");
const types_1 = require("../types");
config_js_1.default.assetsPath = 'https://js.arcgis.com/4.32/@arcgis/core/assets/';
function VrpMap({ solveInput, result }) {
    const mapDivRef = (0, react_1.useRef)(null);
    const viewRef = (0, react_1.useRef)(null);
    const routeLayerRef = (0, react_1.useRef)(null);
    const stopLayerRef = (0, react_1.useRef)(null);
    const labelLayerRef = (0, react_1.useRef)(null);
    (0, react_1.useEffect)(() => {
        if (!mapDivRef.current)
            return;
        const routeLayer = new GraphicsLayer_js_1.default({ title: 'Routes' });
        const stopLayer = new GraphicsLayer_js_1.default({ title: 'Stops' });
        const labelLayer = new GraphicsLayer_js_1.default({ title: 'Labels' });
        const map = new Map_js_1.default({
            basemap: 'osm',
            layers: [routeLayer, stopLayer, labelLayer],
        });
        const view = new MapView_js_1.default({
            container: mapDivRef.current,
            map,
            center: [77.209, 28.614],
            zoom: 10,
            ui: { components: ['zoom', 'compass'] },
        });
        routeLayerRef.current = routeLayer;
        stopLayerRef.current = stopLayer;
        labelLayerRef.current = labelLayer;
        viewRef.current = view;
        return () => {
            view.destroy();
        };
    }, []);
    (0, react_1.useEffect)(() => {
        const routeLayer = routeLayerRef.current;
        const stopLayer = stopLayerRef.current;
        const labelLayer = labelLayerRef.current;
        const view = viewRef.current;
        if (!routeLayer || !stopLayer || !labelLayer || !view)
            return;
        routeLayer.removeAll();
        stopLayer.removeAll();
        labelLayer.removeAll();
        if (!result || !solveInput)
            return;
        const orderCoords = new Map();
        solveInput.orders.forEach((o) => orderCoords.set(o.Name, [o.longitude, o.latitude]));
        const depotCoords = new Map();
        solveInput.depots.forEach((d) => depotCoords.set(d.Name, [d.longitude, d.latitude]));
        const routeDepots = new globalThis.Map();
        solveInput.routes.forEach((r) => routeDepots.set(r.Name, { start: r.StartDepotName, end: r.EndDepotName }));
        const allExtentPoints = [];
        result.routes.forEach((route, idx) => {
            const color = types_1.ROUTE_COLORS[idx % types_1.ROUTE_COLORS.length];
            const depotInfo = routeDepots.get(route.routeName);
            let paths = null;
            if (route.routeGeometry?.paths) {
                paths = route.routeGeometry.paths;
            }
            else {
                const startDepotCoord = depotInfo
                    ? depotCoords.get(depotInfo.start)
                    : null;
                const endDepotCoord = depotInfo ? depotCoords.get(depotInfo.end) : null;
                const orderedStopCoords = route.stops
                    .filter((s) => orderCoords.has(s.orderName))
                    .sort((a, b) => a.sequence - b.sequence)
                    .map((s) => orderCoords.get(s.orderName));
                const pathPoints = [
                    ...(startDepotCoord ? [startDepotCoord] : []),
                    ...orderedStopCoords,
                    ...(endDepotCoord ? [endDepotCoord] : []),
                ];
                if (pathPoints.length >= 2)
                    paths = [pathPoints];
            }
            if (paths) {
                const polyline = new Polyline_js_1.default({
                    paths,
                    spatialReference: { wkid: 4326 },
                });
                const lineSymbol = new SimpleLineSymbol_js_1.default({
                    color,
                    width: 3,
                    style: 'solid',
                });
                routeLayer.add(new Graphic_js_1.default({
                    geometry: polyline,
                    symbol: lineSymbol,
                    attributes: { routeName: route.routeName },
                    popupTemplate: new PopupTemplate_js_1.default({
                        title: `Route: {routeName}`,
                        content: `
                <b>Orders:</b> ${route.totalOrders}<br/>
                <b>Total time:</b> ${route.totalTime.toFixed(1)} min<br/>
                <b>Travel time:</b> ${route.totalTravelTime.toFixed(1)} min<br/>
                <b>Distance:</b> ${(route.totalDistance / 1000).toFixed(1)} km<br/>
                <b>Start:</b> ${new Date(route.startTime).toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' })} IST<br/>
                <b>End:</b> ${new Date(route.endTime).toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
              `,
                    }),
                }));
            }
        });
        solveInput.depots.forEach((depot) => {
            const pt = new Point_js_1.default({
                longitude: depot.longitude,
                latitude: depot.latitude,
            });
            allExtentPoints.push([depot.longitude, depot.latitude]);
            const isAirport = depot.Name.toLowerCase().includes('airport') ||
                depot.Name.toLowerCase().includes('igi');
            const depotEmoji = isAirport ? '\u2708\uFE0F' : '\uD83C\uDFED';
            const depotColor = isAirport ? '#60a5fa' : '#F5A623';
            stopLayer.add(new Graphic_js_1.default({
                geometry: pt,
                symbol: new SimpleMarkerSymbol_js_1.default({
                    style: 'circle',
                    color: isAirport ? '#1e3a5f' : '#5a3a00',
                    size: 28,
                    outline: { color: depotColor, width: 2.5 },
                }),
                attributes: { name: depot.Name, type: 'Depot' },
                popupTemplate: new PopupTemplate_js_1.default({
                    title: `{name}`,
                    content: isAirport
                        ? 'Destination Airport'
                        : 'Start Depot — Dropty Warehouse',
                }),
            }));
            labelLayer.add(new Graphic_js_1.default({
                geometry: pt,
                symbol: new TextSymbol_js_1.default({
                    text: depotEmoji,
                    font: { size: 14 },
                    yoffset: -5,
                }),
            }));
            labelLayer.add(new Graphic_js_1.default({
                geometry: pt,
                symbol: new TextSymbol_js_1.default({
                    text: depot.Name.replace('_', ' '),
                    color: depotColor,
                    font: { size: 10, weight: 'bold' },
                    yoffset: -20,
                    haloColor: '#0f1117',
                    haloSize: 2,
                }),
            }));
        });
        const assignedOrders = new Set(result.routes.flatMap((r) => r.stops.map((s) => s.orderName)));
        result.routes.forEach((route, idx) => {
            const color = types_1.ROUTE_COLORS[idx % types_1.ROUTE_COLORS.length];
            route.stops
                .filter((s) => orderCoords.has(s.orderName))
                .forEach((stop) => {
                const [lng, lat] = orderCoords.get(stop.orderName);
                allExtentPoints.push([lng, lat]);
                const pt = new Point_js_1.default({ longitude: lng, latitude: lat });
                const arriveIST = new Date(stop.arriveTime).toLocaleTimeString('en-IN', {
                    timeZone: 'Asia/Kolkata',
                });
                stopLayer.add(new Graphic_js_1.default({
                    geometry: pt,
                    symbol: new SimpleMarkerSymbol_js_1.default({
                        style: 'circle',
                        color,
                        size: 10,
                        outline: { color: '#fff', width: 1.5 },
                    }),
                    attributes: {
                        name: stop.orderName,
                        routeName: route.routeName,
                        sequence: stop.sequence,
                        arriveTime: arriveIST,
                        waitTime: stop.waitTime,
                    },
                    popupTemplate: new PopupTemplate_js_1.default({
                        title: `{name}`,
                        content: `
                  <b>Route:</b> {routeName}<br/>
                  <b>Sequence:</b> #{sequence}<br/>
                  <b>Arrive:</b> {arriveTime} IST<br/>
                  <b>Wait:</b> {waitTime} min
                `,
                    }),
                }));
                labelLayer.add(new Graphic_js_1.default({
                    geometry: pt,
                    symbol: new TextSymbol_js_1.default({
                        text: String(stop.sequence),
                        color: '#fff',
                        font: { size: 8, weight: 'bold' },
                        haloColor: '#000',
                        haloSize: 1,
                    }),
                }));
            });
        });
        solveInput.orders
            .filter((o) => !assignedOrders.has(o.Name))
            .forEach((order) => {
            const pt = new Point_js_1.default({
                longitude: order.longitude,
                latitude: order.latitude,
            });
            allExtentPoints.push([order.longitude, order.latitude]);
            stopLayer.add(new Graphic_js_1.default({
                geometry: pt,
                symbol: new SimpleMarkerSymbol_js_1.default({
                    style: 'x',
                    color: '#E74C3C',
                    size: 14,
                    outline: { color: '#E74C3C', width: 2 },
                }),
                attributes: { name: order.Name, type: 'Unassigned' },
                popupTemplate: new PopupTemplate_js_1.default({
                    title: `{name}`,
                    content: `<span style="color:#E74C3C"><b>Unassigned order</b></span>`,
                }),
            }));
        });
        if (allExtentPoints.length > 0) {
            const lngs = allExtentPoints.map((p) => p[0]);
            const lats = allExtentPoints.map((p) => p[1]);
            const pad = 0.05;
            view
                .goTo({
                target: {
                    type: 'extent',
                    xmin: Math.min(...lngs) - pad,
                    ymin: Math.min(...lats) - pad,
                    xmax: Math.max(...lngs) + pad,
                    ymax: Math.max(...lats) + pad,
                    spatialReference: { wkid: 4326 },
                },
            }, { animate: true })
                .catch(() => {
            });
        }
    }, [result, solveInput]);
    return <div ref={mapDivRef} style={{ flex: 1, height: '100%' }}/>;
}
//# sourceMappingURL=VrpMap.js.map