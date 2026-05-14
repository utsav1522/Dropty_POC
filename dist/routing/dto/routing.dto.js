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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServiceAreaDto = exports.SolveRouteDto = exports.RouteStopDto = exports.ReverseGeocodeDto = exports.BatchGeocodeDto = exports.GeocodeAddressDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class GeocodeAddressDto {
    address;
}
exports.GeocodeAddressDto = GeocodeAddressDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '42 MG Road, Bangalore, India', description: 'Address to geocode' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], GeocodeAddressDto.prototype, "address", void 0);
class BatchGeocodeDto {
    addresses;
}
exports.BatchGeocodeDto = BatchGeocodeDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: ['42 MG Road, Bangalore', 'Kempegowda International Airport, Bengaluru'], isArray: true }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], BatchGeocodeDto.prototype, "addresses", void 0);
class ReverseGeocodeDto {
    longitude;
    latitude;
}
exports.ReverseGeocodeDto = ReverseGeocodeDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 77.5946, description: 'Longitude (WGS84)' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ReverseGeocodeDto.prototype, "longitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 12.9716, description: 'Latitude (WGS84)' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ReverseGeocodeDto.prototype, "latitude", void 0);
class RouteStopDto {
    longitude;
    latitude;
    name;
    timeWindowStart;
    timeWindowEnd;
}
exports.RouteStopDto = RouteStopDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 77.5946 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], RouteStopDto.prototype, "longitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 12.9716 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], RouteStopDto.prototype, "latitude", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Pickup: Rajesh Kumar' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RouteStopDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '2026-05-15T08:00:00Z', description: 'Earliest arrival (time window start)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RouteStopDto.prototype, "timeWindowStart", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '2026-05-15T10:00:00Z', description: 'Latest arrival (time window end)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RouteStopDto.prototype, "timeWindowEnd", void 0);
class SolveRouteDto {
    stops;
    travelMode;
    startTime;
    returnDirections;
}
exports.SolveRouteDto = SolveRouteDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [RouteStopDto], description: 'Ordered list of stops (min 2)' }),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], SolveRouteDto.prototype, "stops", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        enum: ['Driving Time', 'Driving Distance', 'Trucking Time', 'Trucking Distance'],
        example: 'Driving Time',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SolveRouteDto.prototype, "travelMode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '2026-05-15T06:00:00Z', description: 'Departure time or "now"' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SolveRouteDto.prototype, "startTime", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: true, description: 'Include turn-by-turn directions in response' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], SolveRouteDto.prototype, "returnDirections", void 0);
class ServiceAreaDto {
    facilities;
    breakValues;
    timeOfDay;
}
exports.ServiceAreaDto = ServiceAreaDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Facility locations for which to compute reachability polygons',
        example: [{ longitude: 77.5946, latitude: 12.9716, name: 'Depot A' }],
    }),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], ServiceAreaDto.prototype, "facilities", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: [15, 30, 60],
        description: 'Drive-time break values in minutes',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], ServiceAreaDto.prototype, "breakValues", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '2026-05-15T07:00:00Z', description: 'Departure time for traffic-aware analysis' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ServiceAreaDto.prototype, "timeOfDay", void 0);
//# sourceMappingURL=routing.dto.js.map