"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    port: parseInt(process.env.PORT ?? '3000', 10),
    nodeEnv: process.env.NODE_ENV ?? 'development',
    arcgis: {
        username: process.env.ARCGIS_USERNAME ?? '',
        password: process.env.ARCGIS_PASSWORD ?? '',
        tokenUrl: process.env.ARCGIS_TOKEN_URL ??
            'https://www.arcgis.com/sharing/rest/generateToken',
        geocodeUrl: process.env.ARCGIS_GEOCODE_URL ??
            'https://geocode-api.arcgis.com/arcgis/rest/services/World/GeocodeServer',
        routeUrl: process.env.ARCGIS_ROUTE_URL ??
            'https://route-api.arcgis.com/arcgis/rest/services/World/Route/NAServer/Route_World',
        vrpUrl: process.env.ARCGIS_VRP_URL ??
            'https://logistics.arcgis.com/arcgis/rest/services/World/VehicleRoutingProblem/GPServer/SolveVehicleRoutingProblem',
        serviceAreaUrl: process.env.ARCGIS_SERVICE_AREA_URL ??
            'https://route-api.arcgis.com/arcgis/rest/services/World/ServiceAreas/NAServer/ServiceArea_World',
    },
});
//# sourceMappingURL=configuration.js.map