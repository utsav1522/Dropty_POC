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
var ArcgisServiceAreaService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArcgisServiceAreaService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = __importDefault(require("axios"));
const arcgis_auth_service_1 = require("./arcgis-auth.service");
let ArcgisServiceAreaService = ArcgisServiceAreaService_1 = class ArcgisServiceAreaService {
    auth;
    config;
    logger = new common_1.Logger(ArcgisServiceAreaService_1.name);
    constructor(auth, config) {
        this.auth = auth;
        this.config = config;
    }
    async solveServiceArea(facilities, breakValues = [15, 30, 60], options = {}) {
        const token = await this.auth.getToken();
        const baseUrl = this.config.get('arcgis.serviceAreaUrl');
        const facilitiesParam = facilities
            .map((f) => `${f.longitude},${f.latitude}`)
            .join(';');
        const params = {
            facilities: facilitiesParam,
            defaultBreaks: breakValues.join(','),
            f: 'json',
            token,
            returnPolygons: true,
            outputPolygons: 'esriNAOutputPolygonDetailed',
            travelDirection: 'esriNATravelDirectionFromFacility',
            timeOfDay: options.timeOfDay ?? null,
        };
        const { data } = await axios_1.default.get(`${baseUrl}/solveServiceArea`, {
            params,
        });
        if (data.error) {
            throw new Error(`Service area error: ${JSON.stringify(data.error)}`);
        }
        return (data.saPolygons?.features ?? []).map((f) => ({
            facilityName: String(f.attributes.Name ?? facilities[Number(f.attributes.FacilityID) - 1]?.name ?? ''),
            fromBreak: Number(f.attributes.FromBreak ?? 0),
            toBreak: Number(f.attributes.ToBreak ?? 0),
            geometry: f.geometry,
        }));
    }
};
exports.ArcgisServiceAreaService = ArcgisServiceAreaService;
exports.ArcgisServiceAreaService = ArcgisServiceAreaService = ArcgisServiceAreaService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [arcgis_auth_service_1.ArcgisAuthService,
        config_1.ConfigService])
], ArcgisServiceAreaService);
//# sourceMappingURL=arcgis-service-area.service.js.map