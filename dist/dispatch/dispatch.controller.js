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
exports.DispatchController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const dispatch_service_1 = require("./dispatch.service");
const dispatch_dto_1 = require("./dto/dispatch.dto");
let DispatchController = class DispatchController {
    service;
    constructor(service) {
        this.service = service;
    }
    dispatch(dto) {
        return this.service.dispatch(dto);
    }
    emergencyInsert(dto) {
        return this.service.emergencyInsert(dto);
    }
    reoptimize(dto) {
        return this.service.reoptimize(dto);
    }
    getPriorityQueue() {
        return this.service.getPriorityQueue();
    }
    getSlaStatus() {
        return this.service.getSlaStatus();
    }
};
exports.DispatchController = DispatchController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Run smart dispatch optimization',
        description: '**Core Dropty dispatch cycle:**\n\n' +
            '1. Selects PENDING passengers (priority-sorted by boarding time)\n' +
            '2. Applies time-window rules:\n' +
            '   - `pickup_start = boarding − 6h`\n' +
            '   - `airport_deadline = boarding − 2h`\n' +
            '3. Matches passengers to AVAILABLE vehicles (capacity & shift-aware)\n' +
            '4. Calls ArcGIS VRP API to compute optimized multi-vehicle routes\n' +
            '5. Returns a complete dispatch plan with:\n' +
            '   - Per-vehicle stop sequences with arrival/departure times\n' +
            '   - Unassigned passengers (SLA impossible)\n' +
            '   - SLA violation alerts\n' +
            '   - Cost & time estimates\n\n' +
            '**Edge cases handled:** capacity overflow, tight windows, multi-airport clusters, driver shift limits.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'DispatchResult with routes, unassigned passengers and SLA alerts',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dispatch_dto_1.DispatchRequestDto]),
    __metadata("design:returntype", void 0)
], DispatchController.prototype, "dispatch", null);
__decorate([
    (0, common_1.Post)('emergency-insert'),
    (0, swagger_1.ApiOperation)({
        summary: 'Emergency late-booking insertion',
        description: 'Insert a late-booking passenger into the nearest active vehicle route. ' +
            'Re-runs VRP for only that passenger against available vehicles. ' +
            'Ensures capacity and time-window constraints are still respected.',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Updated dispatch plan' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dispatch_dto_1.EmergencyInsertDto]),
    __metadata("design:returntype", void 0)
], DispatchController.prototype, "emergencyInsert", null);
__decorate([
    (0, common_1.Post)('reoptimize'),
    (0, swagger_1.ApiOperation)({
        summary: 'Re-optimize routes (vehicle breakdown / new bookings)',
        description: 'Triggers a full re-optimization of all SCHEDULED passengers:\n\n' +
            '- If `brokenVehicleId` is provided: marks that vehicle as MAINTENANCE and redistributes its stops\n' +
            '- Resets SCHEDULED passengers to PENDING and re-runs dispatch\n' +
            '- Handles traffic delays by using ArcGIS live traffic-aware routing',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'New optimized dispatch plan' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dispatch_dto_1.ReoptimizeDto]),
    __metadata("design:returntype", void 0)
], DispatchController.prototype, "reoptimize", null);
__decorate([
    (0, common_1.Get)('priority-queue'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get passenger priority queue',
        description: 'Returns all PENDING passengers ranked by boarding time (earliest first).\n\n' +
            'Includes `minutesToDeadline` and `isUrgent` flag for passengers with < 90 min to airport deadline.',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DispatchController.prototype, "getPriorityQueue", null);
__decorate([
    (0, common_1.Get)('sla/status'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get current SLA violation status',
        description: 'Returns passengers with violated or at-risk airport delivery deadlines.',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DispatchController.prototype, "getSlaStatus", null);
exports.DispatchController = DispatchController = __decorate([
    (0, swagger_1.ApiTags)('Dispatch'),
    (0, common_1.Controller)({ path: 'dispatch', version: '1' }),
    __metadata("design:paramtypes", [dispatch_service_1.DispatchService])
], DispatchController);
//# sourceMappingURL=dispatch.controller.js.map