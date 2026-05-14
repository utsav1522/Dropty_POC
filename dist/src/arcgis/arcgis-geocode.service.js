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
var ArcgisGeocodeService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArcgisGeocodeService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = __importDefault(require("axios"));
const arcgis_auth_service_1 = require("./arcgis-auth.service");
let ArcgisGeocodeService = ArcgisGeocodeService_1 = class ArcgisGeocodeService {
    auth;
    config;
    logger = new common_1.Logger(ArcgisGeocodeService_1.name);
    constructor(auth, config) {
        this.auth = auth;
        this.config = config;
    }
    async geocodeAddress(address) {
        const token = await this.auth.getToken();
        return this.geocodeAddressWithToken(address, token);
    }
    async geocodeAddressWithToken(address, token) {
        const baseUrl = this.config.get('arcgis.geocodeUrl');
        const { data } = await axios_1.default.get(`${baseUrl}/findAddressCandidates`, {
            params: {
                SingleLine: address,
                outFields: 'Match_addr,Addr_type',
                maxLocations: 1,
                f: 'json',
                token,
            },
        });
        if (!data.candidates?.length) {
            throw new common_1.BadRequestException(`Cannot geocode address: "${address}"`);
        }
        const top = data.candidates[0];
        return {
            address: top.address,
            longitude: top.location.x,
            latitude: top.location.y,
            score: top.score,
        };
    }
    async reverseGeocode(longitude, latitude) {
        const token = await this.auth.getToken();
        const baseUrl = this.config.get('arcgis.geocodeUrl');
        const { data } = await axios_1.default.get(`${baseUrl}/reverseGeocode`, {
            params: {
                location: `${longitude},${latitude}`,
                f: 'json',
                token,
            },
        });
        if (data.error) {
            throw new common_1.BadRequestException('Reverse geocode failed');
        }
        return {
            address: data.address?.Match_addr ?? '',
            city: data.address?.City ?? '',
            country: data.address?.CountryCode ?? '',
        };
    }
    async batchGeocode(addresses) {
        return Promise.all(addresses.map((a) => this.geocodeAddress(a)));
    }
};
exports.ArcgisGeocodeService = ArcgisGeocodeService;
exports.ArcgisGeocodeService = ArcgisGeocodeService = ArcgisGeocodeService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [arcgis_auth_service_1.ArcgisAuthService,
        config_1.ConfigService])
], ArcgisGeocodeService);
//# sourceMappingURL=arcgis-geocode.service.js.map