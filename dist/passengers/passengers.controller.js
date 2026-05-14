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
exports.PassengersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const passengers_service_1 = require("./passengers.service");
const create_passenger_dto_1 = require("./dto/create-passenger.dto");
const update_passenger_dto_1 = require("./dto/update-passenger.dto");
let PassengersController = class PassengersController {
    service;
    constructor(service) {
        this.service = service;
    }
    create(dto) {
        return this.service.create(dto);
    }
    bulkCreate(dtos) {
        return this.service.bulkCreate(dtos);
    }
    findAll(airport, status) {
        return this.service.findAll({ airport, status });
    }
    getClusters() {
        return this.service.getByAirportCluster();
    }
    slaViolations() {
        return this.service.detectSlaViolations();
    }
    findOne(id) {
        return this.service.findOne(id);
    }
    update(id, dto) {
        return this.service.update(id, dto);
    }
    remove(id) {
        return this.service.remove(id);
    }
};
exports.PassengersController = PassengersController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a passenger booking',
        description: 'Registers a new luggage pickup request. Automatically geocodes the pickup ' +
            'address via ArcGIS and computes pickup_start_time (boarding − 6h) and ' +
            'airport_deadline (boarding − 2h). Passengers are priority-ranked by boarding time.',
    }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Passenger created with computed time windows' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Validation error or geocoding failure' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_passenger_dto_1.CreatePassengerDto]),
    __metadata("design:returntype", void 0)
], PassengersController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('bulk'),
    (0, swagger_1.ApiOperation)({
        summary: 'Bulk create passenger bookings',
        description: 'Create multiple passengers in a single request (e.g. from CSV import or demo seed).',
    }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Passengers created' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", void 0)
], PassengersController.prototype, "bulkCreate", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'List all passengers (priority-sorted)',
        description: 'Returns all passengers sorted by boarding time ascending (earliest = highest priority). ' +
            'Filter by airport (IATA code) or status.',
    }),
    (0, swagger_1.ApiQuery)({ name: 'airport', required: false, example: 'BLR', description: 'Filter by IATA airport code' }),
    (0, swagger_1.ApiQuery)({ name: 'status', required: false, enum: update_passenger_dto_1.PassengerStatus }),
    __param(0, (0, common_1.Query)('airport')),
    __param(1, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], PassengersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('clusters'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get passengers grouped by airport cluster',
        description: 'Groups passengers by destination airport to enable separate routing clusters for multi-airport scenarios.',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PassengersController.prototype, "getClusters", null);
__decorate([
    (0, common_1.Get)('sla/violations'),
    (0, swagger_1.ApiOperation)({
        summary: 'Detect SLA violations and at-risk pickups',
        description: 'Returns passengers whose airport deadline has already passed (violated) ' +
            'or whose pickup window ends in less than 30 minutes (atRisk).',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: '{ violated: [], atRisk: [] }' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PassengersController.prototype, "slaViolations", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a single passenger by ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', format: 'uuid' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Not found' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PassengersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Update a passenger booking',
        description: 'Partial update. Re-geocodes if address changes; recalculates time windows if boarding time changes.',
    }),
    (0, swagger_1.ApiParam)({ name: 'id', format: 'uuid' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_passenger_dto_1.UpdatePassengerDto]),
    __metadata("design:returntype", void 0)
], PassengersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    (0, swagger_1.ApiOperation)({ summary: 'Remove a passenger booking' }),
    (0, swagger_1.ApiParam)({ name: 'id', format: 'uuid' }),
    (0, swagger_1.ApiResponse)({ status: 204 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PassengersController.prototype, "remove", null);
exports.PassengersController = PassengersController = __decorate([
    (0, swagger_1.ApiTags)('Passengers'),
    (0, common_1.Controller)({ path: 'passengers', version: '1' }),
    __metadata("design:paramtypes", [passengers_service_1.PassengersService])
], PassengersController);
//# sourceMappingURL=passengers.controller.js.map