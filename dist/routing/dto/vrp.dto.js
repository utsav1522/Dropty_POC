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
exports.SolveVrpDto = exports.VrpRouteDto = exports.VrpDepotDto = exports.VrpOrderDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class VrpOrderDto {
    Name;
    longitude;
    latitude;
    ServiceTime;
    TimeWindowStart1;
    TimeWindowEnd1;
    MaxViolationTime1;
    DeliveryQuantities;
    Priority;
    boardingTime;
}
exports.VrpOrderDto = VrpOrderDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'ORDER-001',
        description: 'Unique order name (e.g. passenger ID)',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], VrpOrderDto.prototype, "Name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 77.5946, description: 'Pickup longitude' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], VrpOrderDto.prototype, "longitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 12.9716, description: 'Pickup latitude' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], VrpOrderDto.prototype, "latitude", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 10,
        description: 'Service time at stop in minutes',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], VrpOrderDto.prototype, "ServiceTime", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: '2026-05-15T08:00:00Z',
        description: 'Earliest pickup time (pickup_start = boarding − 6h)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VrpOrderDto.prototype, "TimeWindowStart1", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: '2026-05-15T12:00:00Z',
        description: 'Latest pickup time (computed to ensure airport deadline)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VrpOrderDto.prototype, "TimeWindowEnd1", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 0,
        description: 'Max allowable time window violation in minutes (0 = hard constraint)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], VrpOrderDto.prototype, "MaxViolationTime1", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: '2',
        description: 'Number of bags (delivery quantity)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VrpOrderDto.prototype, "DeliveryQuantities", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 1,
        description: 'Priority: 1 = highest (earliest boarding). Auto-assigned when boardingTime is provided.',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], VrpOrderDto.prototype, "Priority", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: '2026-05-15T08:45:00Z',
        description: 'Passenger boarding time (ISO 8601 UTC). ' +
            'Pickup window is auto-computed: TimeWindowStart1 = boarding − 6h, TimeWindowEnd1 = boarding − 5h. ' +
            'Priority is auto-assigned by earliest boarding time. Overrides TimeWindowStart1/End1 if both provided.',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VrpOrderDto.prototype, "boardingTime", void 0);
class VrpDepotDto {
    Name;
    longitude;
    latitude;
    TimeWindowStart1;
    TimeWindowEnd1;
}
exports.VrpDepotDto = VrpDepotDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'DEPOT-BLR',
        description: 'Depot name (referenced by routes)',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], VrpDepotDto.prototype, "Name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 77.5946 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], VrpDepotDto.prototype, "longitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 12.9716 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], VrpDepotDto.prototype, "latitude", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: '2026-05-15T06:00:00Z',
        description: 'Depot open time',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VrpDepotDto.prototype, "TimeWindowStart1", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: '2026-05-15T22:00:00Z',
        description: 'Depot close time',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VrpDepotDto.prototype, "TimeWindowEnd1", void 0);
class VrpRouteDto {
    Name;
    StartDepotName;
    EndDepotName;
    StartDepotServiceTime;
    EndDepotServiceTime;
    EarliestStartTime;
    LatestStartTime;
    Capacities;
    MaxOrderCount;
    MaxTotalTime;
    MaxTotalDistance;
}
exports.VrpRouteDto = VrpRouteDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'VEHICLE-VAN-001',
        description: 'Route/vehicle name',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], VrpRouteDto.prototype, "Name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'DEPOT-BLR',
        description: 'Start depot name (must match a depot Name)',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], VrpRouteDto.prototype, "StartDepotName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'DEPOT-BLR', description: 'End depot name' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], VrpRouteDto.prototype, "EndDepotName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 10,
        description: 'Service time at start depot in minutes',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], VrpRouteDto.prototype, "StartDepotServiceTime", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 15,
        description: 'Service time at end depot in minutes',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], VrpRouteDto.prototype, "EndDepotServiceTime", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: '2026-05-15T06:00:00Z',
        description: 'Earliest route start time',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VrpRouteDto.prototype, "EarliestStartTime", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: '2026-05-15T08:00:00Z',
        description: 'Latest route start time',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VrpRouteDto.prototype, "LatestStartTime", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: '150',
        description: 'Max bag capacity for this vehicle',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VrpRouteDto.prototype, "Capacities", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 5, description: 'Max number of orders' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], VrpRouteDto.prototype, "MaxOrderCount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 300,
        description: 'Max total route time in minutes',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], VrpRouteDto.prototype, "MaxTotalTime", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 200,
        description: 'Max total route distance in kilometres',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], VrpRouteDto.prototype, "MaxTotalDistance", void 0);
class SolveVrpDto {
    orders;
    depots;
    routes;
    async;
}
exports.SolveVrpDto = SolveVrpDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [VrpOrderDto],
        description: 'Pickup orders to assign to vehicles',
    }),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], SolveVrpDto.prototype, "orders", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [VrpDepotDto],
        description: 'Depot locations (vehicle start/end points)',
    }),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], SolveVrpDto.prototype, "depots", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [VrpRouteDto],
        description: 'Available vehicles / routes',
    }),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], SolveVrpDto.prototype, "routes", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: false,
        description: 'Use async job submission (recommended for >150 orders)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SolveVrpDto.prototype, "async", void 0);
//# sourceMappingURL=vrp.dto.js.map