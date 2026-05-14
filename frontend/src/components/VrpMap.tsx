import { useEffect, useRef } from 'react';
import esriConfig from '@arcgis/core/config.js';
import EsriMap from '@arcgis/core/Map.js';
import MapView from '@arcgis/core/views/MapView.js';
import GraphicsLayer from '@arcgis/core/layers/GraphicsLayer.js';
import MapImageLayer from '@arcgis/core/layers/MapImageLayer.js';
import esriId from '@arcgis/core/identity/IdentityManager.js';
import Graphic from '@arcgis/core/Graphic.js';
import Point from '@arcgis/core/geometry/Point.js';
import Polyline from '@arcgis/core/geometry/Polyline.js';
import SimpleMarkerSymbol from '@arcgis/core/symbols/SimpleMarkerSymbol.js';
import SimpleLineSymbol from '@arcgis/core/symbols/SimpleLineSymbol.js';
import TextSymbol from '@arcgis/core/symbols/TextSymbol.js';
import PopupTemplate from '@arcgis/core/PopupTemplate.js';
import '@arcgis/core/assets/esri/themes/dark/main.css';

import type { SolveVrpRequest, VrpSolveResult } from '../types';
import { ROUTE_COLORS } from '../types';

// Point ArcGIS to CDN assets (avoids copying 500MB into /public)
esriConfig.assetsPath = 'https://js.arcgis.com/4.32/@arcgis/core/assets/';

interface Props {
  token?: string;
  solveInput: SolveVrpRequest | null;
  result: VrpSolveResult | null;
}

export default function VrpMap({ token, solveInput, result }: Props) {
  const mapDivRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<MapView | null>(null);
  const mapRef = useRef<EsriMap | null>(null);
  const routeLayerRef = useRef<GraphicsLayer | null>(null);
  const stopLayerRef = useRef<GraphicsLayer | null>(null);
  const labelLayerRef = useRef<GraphicsLayer | null>(null);
  const trafficLayerRef = useRef<MapImageLayer | null>(null);

  // Initialise map once
  useEffect(() => {
    if (!mapDivRef.current) return;

    const routeLayer = new GraphicsLayer({ title: 'Routes' });
    const stopLayer = new GraphicsLayer({ title: 'Stops' });
    const labelLayer = new GraphicsLayer({ title: 'Labels' });

    const map = new EsriMap({
      basemap: 'osm',
      layers: [routeLayer, stopLayer, labelLayer],
    });

    mapRef.current = map;

    const view = new MapView({
      container: mapDivRef.current,
      map,
      center: [77.209, 28.614], // Delhi NCR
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

  // Add live traffic layer once token is available
  useEffect(() => {
    if (!token || !mapRef.current || trafficLayerRef.current) return;

    // Register token so SDK authenticates requests to ArcGIS services
    esriId.registerToken({
      token,
      server: 'https://www.arcgis.com/sharing/rest',
      ssl: true,
    });

    // World Traffic Service — updated every 5 min from TomTom
    const trafficLayer = new MapImageLayer({
      url: 'https://traffic.arcgis.com/arcgis/rest/services/World/Traffic/MapServer',
      opacity: 0.55,
      title: 'Live Traffic',
    });
    // Insert below route/stop graphics so routes stay visible on top
    mapRef.current.add(trafficLayer, 0);
    trafficLayerRef.current = trafficLayer;
  }, [token]);

  // Re-render graphics whenever result changes
  useEffect(() => {
    const routeLayer = routeLayerRef.current;
    const stopLayer = stopLayerRef.current;
    const labelLayer = labelLayerRef.current;
    const view = viewRef.current;

    if (!routeLayer || !stopLayer || !labelLayer || !view) return;

    routeLayer.removeAll();
    stopLayer.removeAll();
    labelLayer.removeAll();

    if (!result || !solveInput) return;

    // Build coordinate lookups
    const orderCoords = new Map<string, [number, number]>();
    solveInput.orders.forEach((o) =>
      orderCoords.set(o.Name, [o.longitude, o.latitude]),
    );

    const depotCoords = new Map<string, [number, number]>();
    solveInput.depots.forEach((d) =>
      depotCoords.set(d.Name, [d.longitude, d.latitude]),
    );

    // Find which route each input route uses as start/end depot
    const routeDepots = new globalThis.Map<
      string,
      { start: string; end: string }
    >();
    solveInput.routes.forEach((r) =>
      routeDepots.set(r.Name, { start: r.StartDepotName, end: r.EndDepotName }),
    );

    const allExtentPoints: Array<[number, number]> = [];

    // ── Draw routes ──────────────────────────────────────────────────────────
    result.routes.forEach((route, idx) => {
      const color = ROUTE_COLORS[idx % ROUTE_COLORS.length];
      const depotInfo = routeDepots.get(route.routeName);

      let paths: number[][][] | null = null;

      if (route.routeGeometry?.paths) {
        // Use actual road-following geometry from ArcGIS Logistics
        paths = route.routeGeometry.paths;
      } else {
        // Fallback: connect-the-dots from stop coordinates
        const startDepotCoord = depotInfo
          ? depotCoords.get(depotInfo.start)
          : null;
        const endDepotCoord = depotInfo ? depotCoords.get(depotInfo.end) : null;

        const orderedStopCoords: Array<[number, number]> = route.stops
          .filter((s) => orderCoords.has(s.orderName))
          .sort((a, b) => a.sequence - b.sequence)
          .map((s) => orderCoords.get(s.orderName)!);

        const pathPoints: Array<[number, number]> = [
          ...(startDepotCoord ? [startDepotCoord] : []),
          ...orderedStopCoords,
          ...(endDepotCoord ? [endDepotCoord] : []),
        ];
        if (pathPoints.length >= 2) paths = [pathPoints];
      }

      if (paths) {
        const polyline = new Polyline({
          paths,
          spatialReference: { wkid: 4326 },
        });
        const lineSymbol = new SimpleLineSymbol({
          color,
          width: 3,
          style: 'solid',
        });
        routeLayer.add(
          new Graphic({
            geometry: polyline,
            symbol: lineSymbol,
            attributes: { routeName: route.routeName },
            popupTemplate: new PopupTemplate({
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
          }),
        );
      }
    });

    // ── Draw depots ──────────────────────────────────────────────────────────
    solveInput.depots.forEach((depot) => {
      const pt = new Point({
        longitude: depot.longitude,
        latitude: depot.latitude,
      });
      allExtentPoints.push([depot.longitude, depot.latitude]);

      const isAirport =
        depot.Name.toLowerCase().includes('airport') ||
        depot.Name.toLowerCase().includes('igi');
      const depotEmoji = isAirport ? '\u2708\uFE0F' : '\uD83C\uDFED'; // ✈️ or 🏭
      const depotColor = isAirport ? '#60a5fa' : '#F5A623';

      // Background circle
      stopLayer.add(
        new Graphic({
          geometry: pt,
          symbol: new SimpleMarkerSymbol({
            style: 'circle',
            color: isAirport ? '#1e3a5f' : '#5a3a00',
            size: 28,
            outline: { color: depotColor, width: 2.5 },
          }),
          attributes: { name: depot.Name, type: 'Depot' },
          popupTemplate: new PopupTemplate({
            title: `{name}`,
            content: isAirport
              ? 'Destination Airport'
              : 'Start Depot — Dropty Warehouse',
          }),
        }),
      );

      // Emoji icon on top
      labelLayer.add(
        new Graphic({
          geometry: pt,
          symbol: new TextSymbol({
            text: depotEmoji,
            font: { size: 14 },
            yoffset: -5,
          }),
        }),
      );

      // Name label below
      labelLayer.add(
        new Graphic({
          geometry: pt,
          symbol: new TextSymbol({
            text: depot.Name.replace('_', ' '),
            color: depotColor,
            font: { size: 10, weight: 'bold' },
            yoffset: -20,
            haloColor: '#0f1117',
            haloSize: 2,
          }),
        }),
      );
    });

    // ── Draw assigned stops ──────────────────────────────────────────────────
    const assignedOrders = new Set(
      result.routes.flatMap((r) => r.stops.map((s) => s.orderName)),
    );

    result.routes.forEach((route, idx) => {
      const color = ROUTE_COLORS[idx % ROUTE_COLORS.length];
      route.stops
        .filter((s) => orderCoords.has(s.orderName))
        .forEach((stop) => {
          const [lng, lat] = orderCoords.get(stop.orderName)!;
          allExtentPoints.push([lng, lat]);
          const pt = new Point({ longitude: lng, latitude: lat });
          const arriveIST = new Date(stop.arriveTime).toLocaleTimeString(
            'en-IN',
            {
              timeZone: 'Asia/Kolkata',
            },
          );

          stopLayer.add(
            new Graphic({
              geometry: pt,
              symbol: new SimpleMarkerSymbol({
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
              popupTemplate: new PopupTemplate({
                title: `{name}`,
                content: `
                  <b>Route:</b> {routeName}<br/>
                  <b>Sequence:</b> #{sequence}<br/>
                  <b>Arrive:</b> {arriveTime} IST<br/>
                  <b>Wait:</b> {waitTime} min
                `,
              }),
            }),
          );

          // Sequence number label
          labelLayer.add(
            new Graphic({
              geometry: pt,
              symbol: new TextSymbol({
                text: String(stop.sequence),
                color: '#fff',
                font: { size: 8, weight: 'bold' },
                haloColor: '#000',
                haloSize: 1,
              }),
            }),
          );
        });
    });

    // ── Draw unassigned orders ────────────────────────────────────────────────
    solveInput.orders
      .filter((o) => !assignedOrders.has(o.Name))
      .forEach((order) => {
        const pt = new Point({
          longitude: order.longitude,
          latitude: order.latitude,
        });
        allExtentPoints.push([order.longitude, order.latitude]);

        stopLayer.add(
          new Graphic({
            geometry: pt,
            symbol: new SimpleMarkerSymbol({
              style: 'x',
              color: '#E74C3C',
              size: 14,
              outline: { color: '#E74C3C', width: 2 },
            }),
            attributes: { name: order.Name, type: 'Unassigned' },
            popupTemplate: new PopupTemplate({
              title: `{name}`,
              content: `<span style="color:#E74C3C"><b>Unassigned order</b></span>`,
            }),
          }),
        );
      });

    // ── Zoom to fit all points ─────────────────────────────────────────────
    if (allExtentPoints.length > 0) {
      const lngs = allExtentPoints.map((p) => p[0]);
      const lats = allExtentPoints.map((p) => p[1]);
      const pad = 0.05;
      view
        .goTo(
          {
            target: {
              type: 'extent',
              xmin: Math.min(...lngs) - pad,
              ymin: Math.min(...lats) - pad,
              xmax: Math.max(...lngs) + pad,
              ymax: Math.max(...lats) + pad,
              spatialReference: { wkid: 4326 },
            },
          },
          { animate: true },
        )
        .catch(() => {
          // silently ignore goTo errors (view may be destroyed)
        });
    }
  }, [result, solveInput]);

  return <div ref={mapDivRef} style={{ flex: 1, height: '100%' }} />;
}
