"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var ArcgisRouteService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArcgisRouteService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = __importDefault(require("axios"));
const arcgis_auth_service_1 = require("./arcgis-auth.service");
let ArcgisRouteService = ArcgisRouteService_1 = class ArcgisRouteService {
    auth;
    config;
    logger = new common_1.Logger(ArcgisRouteService_1.name);
    constructor(auth, config) {
        this.auth = auth;
        this.config = config;
    }
    async solveRoute(stops, options = {}) {
        const token = await this.auth.getToken();
        const baseUrl = this.config.get('arcgis.routeUrl');
        const stopsParam = stops
            .map((s) => `${s.longitude},${s.latitude}`)
            .join(';');
        const params = {
            stops: stopsParam,
            f: 'json',
            token,
            returnDirections: options.returnDirections ?? true,
            directionsLanguage: 'en',
            travelMode: JSON.stringify({
                attributeParameterValues: [],
                description: '',
                distanceAttributeName: 'Kilometers',
                id: 'FEgifRtFndKNcJMJ',
                impedanceAttributeName: 'TravelTime',
                name: options.travelMode ?? 'Driving Time',
                restrictionAttributeNames: ['Oneway', 'Avoid Unpaved Roads'],
                simplificationTolerance: 2,
                simplificationToleranceUnits: 'esriMeters',
                timeAttributeName: 'TravelTime',
                type: 'AUTOMOBILE',
                useHierarchy: true,
                uturnAtJunctions: 'esriNFSBAtDeadEndsAndIntersections',
            }),
            startTime: options.startTime ?? 'now',
            outputLines: 'esriNAOutputLineTrueShapeWithMeasure',
        };
        const { data } = await axios_1.default.get(`${baseUrl}/solve`, { params });
        if (data.error) {
            throw new Error(`ArcGIS Route error: ${JSON.stringify(data.error)}`);
        }
        const route = data.routes?.features?.[0]?.attributes ?? {};
        const dirs = (data.directions?.[0]?.features ?? []).map((f) => f.attributes.text);
        return {
            totalTime: route.Total_TravelTime ?? 0,
            totalDistance: route.Total_Kilometers ?? 0,
            directions: dirs,
            geometry: data.routes?.features?.[0]?.geometry ?? {},
        };
    }
};
exports.ArcgisRouteService = ArcgisRouteService;
exports.ArcgisRouteService = ArcgisRouteService = ArcgisRouteService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [arcgis_auth_service_1.ArcgisAuthService,
        config_1.ConfigService])
], ArcgisRouteService);
//# sourceMappingURL=arcgis-route.service.js.map