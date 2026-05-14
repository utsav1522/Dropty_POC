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
exports.DashboardController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const dashboard_service_1 = require("./dashboard.service");
let DashboardController = class DashboardController {
    service;
    constructor(service) {
        this.service = service;
    }
    getKpis() {
        return this.service.getKpis();
    }
    getPriorityQueue() {
        return this.service.getPriorityQueue();
    }
    getFleetStatus() {
        return this.service.getFleetStatus();
    }
    getAirportTimeline() {
        return this.service.getAirportTimeline();
    }
};
exports.DashboardController = DashboardController;
__decorate([
    (0, common_1.Get)('kpis'),
    (0, swagger_1.ApiOperation)({
        summary: 'Live operational KPI snapshot',
        description: 'Returns real-time KPIs for the Dropty operations dashboard:\n\n' +
            '- Passenger counts by status and airport\n' +
            '- Vehicle fleet utilization\n' +
            '- SLA violation summary\n' +
            '- Total bags in transit\n\n' +
            'Poll this endpoint every 30–60 seconds to drive a live dashboard.',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'KPI snapshot object' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DashboardController.prototype, "getKpis", null);
__decorate([
    (0, common_1.Get)('priority-queue'),
    (0, swagger_1.ApiOperation)({
        summary: 'Live passenger priority queue (boarding-time sorted)',
        description: 'Returns PENDING passengers ranked 1–N by boarding time.\n\n' +
            'Includes `isUrgent` flag and `minutesToDeadline` for each passenger.',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DashboardController.prototype, "getPriorityQueue", null);
__decorate([
    (0, common_1.Get)('fleet'),
    (0, swagger_1.ApiOperation)({
        summary: 'Live fleet status for map overlay',
        description: 'Returns all vehicles with current status, GPS position (if set), ' +
            'utilization percentage and assigned route info.',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DashboardController.prototype, "getFleetStatus", null);
__decorate([
    (0, common_1.Get)('airport-timeline'),
    (0, swagger_1.ApiOperation)({
        summary: 'Airport delivery timeline by airport cluster',
        description: 'Returns deliveries grouped by destination airport, sorted by airport deadline ' +
            '(earliest first). Use this to monitor per-airport SLA compliance.',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DashboardController.prototype, "getAirportTimeline", null);
exports.DashboardController = DashboardController = __decorate([
    (0, swagger_1.ApiTags)('Dashboard'),
    (0, common_1.Controller)({ path: 'dashboard', version: '1' }),
    __metadata("design:paramtypes", [dashboard_service_1.DashboardService])
], DashboardController);
//# sourceMappingURL=dashboard.controller.js.map