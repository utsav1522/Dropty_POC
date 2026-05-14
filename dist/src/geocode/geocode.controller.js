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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeocodeController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const arcgis_geocode_service_1 = require("../arcgis/arcgis-geocode.service");
const geocode_address_dto_1 = require("./dto/geocode-address.dto");
let GeocodeController = class GeocodeController {
    geocodeSvc;
    constructor(geocodeSvc) {
        this.geocodeSvc = geocodeSvc;
    }
    async geocodeAddress(dto, req) {
        const auth = req.headers['authorization'];
        if (!auth?.startsWith('Bearer ')) {
            throw new common_1.UnauthorizedException('Bearer token required');
        }
        const token = auth.slice(7);
        const parts = [
            dto.address,
            dto.district,
            dto.city,
            dto.state,
            dto.pinCode,
            dto.country ?? 'India',
        ].filter(Boolean);
        const singleLine = parts.join(', ');
        return this.geocodeSvc.geocodeAddressWithToken(singleLine, token);
    }
};
exports.GeocodeController = GeocodeController;
__decorate([
    (0, common_1.Post)('address'),
    (0, swagger_1.ApiOperation)({
        summary: 'Convert a passenger address to coordinates',
        description: [
            'Accepts structured address fields (street, district, city, state, country, pin code)',
            'and returns precise latitude/longitude using the ArcGIS World Geocoding Service.',
            '',
            '**Authentication:** Include the ArcGIS Bearer token from `/v1/auth/token`.',
        ].join('\n'),
    }),
    (0, swagger_1.ApiBody)({
        type: geocode_address_dto_1.GeocodeAddressDto,
        examples: {
            noida_sector63: {
                summary: 'Dropty Warehouse — Sector 63 Noida',
                value: {
                    address: 'D Block, Sector 63',
                    district: 'Gautam Buddha Nagar',
                    city: 'Noida',
                    state: 'Uttar Pradesh',
                    country: 'India',
                    pinCode: '201301',
                },
            },
            delhi_connaught: {
                summary: 'Sample passenger — Connaught Place Delhi',
                value: {
                    address: 'Block A, Connaught Place',
                    city: 'New Delhi',
                    state: 'Delhi',
                    country: 'India',
                    pinCode: '110001',
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Geocoded coordinates',
        schema: {
            example: {
                address: 'D Block, Sector 63, Noida, Uttar Pradesh 201301',
                longitude: 77.3744,
                latitude: 28.6275,
                score: 90.5,
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Address could not be geocoded' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Missing or invalid Bearer token' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [geocode_address_dto_1.GeocodeAddressDto, Object]),
    __metadata("design:returntype", Promise)
], GeocodeController.prototype, "geocodeAddress", null);
exports.GeocodeController = GeocodeController = __decorate([
    (0, swagger_1.ApiTags)('Geocode'),
    (0, swagger_1.ApiBearerAuth)('arcgis-token'),
    (0, common_1.Controller)({ path: 'geocode', version: '1' }),
    __metadata("design:paramtypes", [arcgis_geocode_service_1.ArcgisGeocodeService])
], GeocodeController);
//# sourceMappingURL=geocode.controller.js.map