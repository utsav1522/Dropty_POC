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
exports.RoutingService = void 0;
const common_1 = require("@nestjs/common");
const arcgis_vrp_service_1 = require("../arcgis/arcgis-vrp.service");
let RoutingService = class RoutingService {
    vrpSvc;
    constructor(vrpSvc) {
        this.vrpSvc = vrpSvc;
    }
    async solveVrp(dto, token) {
        const { depots, routes, async: useAsync } = dto;
        const sorted = [...dto.orders].sort((a, b) => {
            if (!a.boardingTime && !b.boardingTime)
                return 0;
            if (!a.boardingTime)
                return 1;
            if (!b.boardingTime)
                return -1;
            return (new Date(a.boardingTime).getTime() - new Date(b.boardingTime).getTime());
        });
        const orders = sorted.map((order, idx) => {
            const priority = order.Priority ?? idx + 1;
            if (order.boardingTime) {
                const boarding = new Date(order.boardingTime).getTime();
                return {
                    ...order,
                    Priority: priority,
                    TimeWindowStart1: order.TimeWindowStart1 ??
                        new Date(boarding - 6 * 3_600_000).toISOString(),
                    TimeWindowEnd1: order.TimeWindowEnd1 ??
                        new Date(boarding - 5 * 3_600_000).toISOString(),
                };
            }
            return { ...order, Priority: priority };
        });
        if (useAsync) {
            return this.vrpSvc.submitVrpJob(orders, depots, routes, {}, token);
        }
        return this.vrpSvc.solveVrp(orders, depots, routes, {}, token);
    }
};
exports.RoutingService = RoutingService;
exports.RoutingService = RoutingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [arcgis_vrp_service_1.ArcgisVrpService])
], RoutingService);
//# sourceMappingURL=routing.service.js.map