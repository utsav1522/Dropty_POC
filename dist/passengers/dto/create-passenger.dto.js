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
exports.CreatePassengerDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class CreatePassengerDto {
    passengerName;
    pickupAddress;
    boardingTime;
    flightDepartureTime;
    numberOfBags;
    airport;
    pnr;
    phoneNumber;
    email;
    pickupNotes;
}
exports.CreatePassengerDto = CreatePassengerDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Rajesh Kumar', description: 'Full name of the passenger' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreatePassengerDto.prototype, "passengerName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '42, MG Road, Bangalore 560001',
        description: 'Full pickup address',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreatePassengerDto.prototype, "pickupAddress", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2026-05-15T08:00:00Z',
        description: 'Flight boarding time (ISO 8601 UTC). Pickup window & priority derived from this.',
    }),
    (0, class_validator_1.IsISO8601)(),
    __metadata("design:type", String)
], CreatePassengerDto.prototype, "boardingTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2026-05-15T08:45:00Z',
        description: 'Flight departure time (ISO 8601 UTC)',
    }),
    (0, class_validator_1.IsISO8601)(),
    __metadata("design:type", String)
], CreatePassengerDto.prototype, "flightDepartureTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2, description: 'Number of bags (affects vehicle capacity allocation)' }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10),
    __metadata("design:type", Number)
], CreatePassengerDto.prototype, "numberOfBags", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'BLR', description: 'IATA airport code' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreatePassengerDto.prototype, "airport", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'AI-203', description: 'Passenger Name Record (PNR / booking ref)' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreatePassengerDto.prototype, "pnr", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '+919876543210' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePassengerDto.prototype, "phoneNumber", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'passenger@example.com' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], CreatePassengerDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Gate 12, Ring Road facing', description: 'Additional pickup instructions' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePassengerDto.prototype, "pickupNotes", void 0);
//# sourceMappingURL=create-passenger.dto.js.map