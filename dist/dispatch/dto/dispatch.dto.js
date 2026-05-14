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
exports.ReoptimizeDto = exports.EmergencyInsertDto = exports.DispatchRequestDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class DispatchRequestDto {
    passengerIds;
    vehicleIds;
    async;
    defaultServiceTimeMinutes;
}
exports.DispatchRequestDto = DispatchRequestDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: ['uuid-1', 'uuid-2'],
        description: 'Passenger IDs to dispatch. Leave empty to auto-select all PENDING passengers.',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], DispatchRequestDto.prototype, "passengerIds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: ['vehicle-uuid-1'],
        description: 'Vehicle IDs to use. Leave empty to auto-select all AVAILABLE vehicles.',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], DispatchRequestDto.prototype, "vehicleIds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: false,
        description: 'Submit VRP as async job (recommended for >150 passengers)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], DispatchRequestDto.prototype, "async", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 10, description: 'Service time per stop in minutes (default 10)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], DispatchRequestDto.prototype, "defaultServiceTimeMinutes", void 0);
class EmergencyInsertDto {
    passengerId;
    preferredVehicleId;
}
exports.EmergencyInsertDto = EmergencyInsertDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'passenger-uuid', description: 'Passenger ID to emergency-insert into active routes' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EmergencyInsertDto.prototype, "passengerId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'vehicle-uuid', description: 'Preferred vehicle ID for insertion (optional)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EmergencyInsertDto.prototype, "preferredVehicleId", void 0);
class ReoptimizeDto {
    brokenVehicleId;
    async;
}
exports.ReoptimizeDto = ReoptimizeDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 'vehicle-uuid',
        description: 'If a vehicle breaks down, redistribute its stops to this (or all available) vehicles.',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ReoptimizeDto.prototype, "brokenVehicleId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], ReoptimizeDto.prototype, "async", void 0);
//# sourceMappingURL=dispatch.dto.js.map