"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArcgisModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const arcgis_auth_service_1 = require("./arcgis-auth.service");
const arcgis_vrp_service_1 = require("./arcgis-vrp.service");
const arcgis_geocode_service_1 = require("./arcgis-geocode.service");
let ArcgisModule = class ArcgisModule {
};
exports.ArcgisModule = ArcgisModule;
exports.ArcgisModule = ArcgisModule = __decorate([
    (0, common_1.Module)({
        imports: [config_1.ConfigModule],
        providers: [arcgis_auth_service_1.ArcgisAuthService, arcgis_vrp_service_1.ArcgisVrpService, arcgis_geocode_service_1.ArcgisGeocodeService],
        exports: [arcgis_auth_service_1.ArcgisAuthService, arcgis_vrp_service_1.ArcgisVrpService, arcgis_geocode_service_1.ArcgisGeocodeService],
    })
], ArcgisModule);
//# sourceMappingURL=arcgis.module.js.map