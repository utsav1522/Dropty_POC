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
exports.CreateVehicleDto = exports.VehicleStatus = exports.VehicleType = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
var VehicleType;
(function (VehicleType) {
    VehicleType["VAN"] = "VAN";
    VehicleType["TRUCK"] = "TRUCK";
    VehicleType["SEDAN"] = "SEDAN";
    VehicleType["MOTORCYCLE"] = "MOTORCYCLE";
})(VehicleType || (exports.VehicleType = VehicleType = {}));
var VehicleStatus;
(function (VehicleStatus) {
    VehicleStatus["AVAILABLE"] = "AVAILABLE";
    VehicleStatus["ON_ROUTE"] = "ON_ROUTE";
    VehicleStatus["IDLE"] = "IDLE";
    VehicleStatus["MAINTENANCE"] = "MAINTENANCE";
    VehicleStatus["OFFLINE"] = "OFFLINE";
})(VehicleStatus || (exports.VehicleStatus = VehicleStatus = {}));
class CreateVehicleDto {
    name;
    type;
    maxCapacityBags;
    driverName;
    driverPhone;
    depotLongitude;
    depotLatitude;
    depotAddress;
    shiftStartTime;
    shiftEndTime;
    maxShiftHours;
}
exports.CreateVehicleDto = CreateVehicleDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'VAN-001', description: 'Unique vehicle identifier / plate' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateVehicleDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: VehicleType, example: VehicleType.VAN }),
    (0, class_validator_1.IsEnum)(VehicleType),
    __metadata("design:type", String)
], CreateVehicleDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 20, description: 'Maximum number of bags this vehicle can carry' }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(200),
    __metadata("design:type", Number)
], CreateVehicleDto.prototype, "maxCapacityBags", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Rajesh Driver', description: 'Driver name' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateVehicleDto.prototype, "driverName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '+919876543210' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateVehicleDto.prototype, "driverPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 77.5946, description: 'Current depot / start longitude' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateVehicleDto.prototype, "depotLongitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 12.9716, description: 'Current depot / start latitude' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateVehicleDto.prototype, "depotLatitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Indiranagar Depot, Bangalore', description: 'Depot address' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateVehicleDto.prototype, "depotAddress", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '2026-05-15T06:00:00Z', description: 'Shift start time (ISO 8601)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsISO8601)(),
    __metadata("design:type", String)
], CreateVehicleDto.prototype, "shiftStartTime", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '2026-05-15T18:00:00Z', description: 'Shift end time (ISO 8601). Max drive hours enforced.' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsISO8601)(),
    __metadata("design:type", String)
], CreateVehicleDto.prototype, "shiftEndTime", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 8, description: 'Maximum shift duration in hours' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateVehicleDto.prototype, "maxShiftHours", void 0);
//# sourceMappingURL=create-vehicle.dto.js.map