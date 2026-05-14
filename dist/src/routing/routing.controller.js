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
exports.VrpController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const routing_service_1 = require("./routing.service");
const vrp_dto_1 = require("./dto/vrp.dto");
let VrpController = class VrpController {
    svc;
    constructor(svc) {
        this.svc = svc;
    }
    solveVrp(req, dto) {
        const authHeader = req.headers['authorization'] ?? '';
        const token = authHeader.replace(/^Bearer\s+/i, '').trim();
        if (!token) {
            throw new common_1.UnauthorizedException('Provide the ArcGIS token in the Authorization header: Bearer <token>');
        }
        return this.svc.solveVrp(dto, token);
    }
};
exports.VrpController = VrpController;
__decorate([
    (0, common_1.Post)('solve'),
    (0, swagger_1.ApiBearerAuth)('arcgis-token'),
    (0, swagger_1.ApiOperation)({
        summary: 'Solve a Vehicle Routing Problem',
        description: 'Submit orders, depots and vehicles to the ArcGIS VRP solver and receive optimized routes.\n\n' +
            '**Requires:** paste the token from `POST /v1/auth/token` into the Authorize button above.\n\n' +
            '**ArcGIS endpoint:** `POST logistics.arcgis.com/.../SolveVehicleRoutingProblem/submitJob`\n\n' +
            '**Business rules applied automatically:**\n' +
            '- `TimeWindowStart1` = `boardingTime − 6 h` (earliest pickup)\n' +
            '- `TimeWindowEnd1` = `boardingTime − 5 h` (1-hour pickup window)\n' +
            '- Orders sorted by boarding time — earliest boarding = Priority 1',
    }),
    (0, swagger_1.ApiBody)({
        type: vrp_dto_1.SolveVrpDto,
        examples: {
            delhi_ncr_10_customers: {
                summary: 'Delhi NCR — 10 customers, 2 depots, 3 vans',
                value: {
                    orders: [
                        {
                            Name: 'Cust_001',
                            longitude: 77.0941,
                            latitude: 28.4916,
                            boardingTime: '2026-05-15T06:00:00Z',
                            DeliveryQuantities: '1',
                            ServiceTime: 10,
                            MaxViolationTime1: 30,
                        },
                        {
                            Name: 'Cust_002',
                            longitude: 77.3267,
                            latitude: 28.5706,
                            boardingTime: '2026-05-15T06:10:00Z',
                            DeliveryQuantities: '2',
                            ServiceTime: 10,
                            MaxViolationTime1: 30,
                        },
                        {
                            Name: 'Cust_003',
                            longitude: 77.1527,
                            latitude: 28.5204,
                            boardingTime: '2026-05-15T06:20:00Z',
                            DeliveryQuantities: '2',
                            ServiceTime: 10,
                            MaxViolationTime1: 30,
                        },
                        {
                            Name: 'Cust_004',
                            longitude: 77.059,
                            latitude: 28.5921,
                            boardingTime: '2026-05-15T06:30:00Z',
                            DeliveryQuantities: '1',
                            ServiceTime: 10,
                            MaxViolationTime1: 30,
                        },
                        {
                            Name: 'Cust_005',
                            longitude: 77.209,
                            latitude: 28.6448,
                            boardingTime: '2026-05-15T06:40:00Z',
                            DeliveryQuantities: '2',
                            ServiceTime: 10,
                            MaxViolationTime1: 30,
                        },
                        {
                            Name: 'Cust_006',
                            longitude: 77.312,
                            latitude: 28.635,
                            boardingTime: '2026-05-15T06:50:00Z',
                            DeliveryQuantities: '1',
                            ServiceTime: 10,
                            MaxViolationTime1: 30,
                        },
                        {
                            Name: 'Cust_007',
                            longitude: 77.28,
                            latitude: 28.495,
                            boardingTime: '2026-05-15T07:00:00Z',
                            DeliveryQuantities: '3',
                            ServiceTime: 10,
                            MaxViolationTime1: 30,
                        },
                        {
                            Name: 'Cust_008',
                            longitude: 77.4538,
                            latitude: 28.6626,
                            boardingTime: '2026-05-15T07:10:00Z',
                            DeliveryQuantities: '2',
                            ServiceTime: 10,
                            MaxViolationTime1: 30,
                        },
                        {
                            Name: 'Cust_009',
                            longitude: 77.178,
                            latitude: 28.689,
                            boardingTime: '2026-05-15T07:20:00Z',
                            DeliveryQuantities: '1',
                            ServiceTime: 10,
                            MaxViolationTime1: 30,
                        },
                        {
                            Name: 'Cust_010',
                            longitude: 77.035,
                            latitude: 28.63,
                            boardingTime: '2026-05-15T07:30:00Z',
                            DeliveryQuantities: '2',
                            ServiceTime: 10,
                            MaxViolationTime1: 30,
                        },
                    ],
                    depots: [
                        {
                            Name: 'Dropty_Warehouse',
                            longitude: 77.374,
                            latitude: 28.62,
                            TimeWindowStart1: '2026-05-14T23:30:00Z',
                            TimeWindowEnd1: '2026-05-15T12:00:00Z',
                        },
                        {
                            Name: 'IGI_Airport_T3',
                            longitude: 77.0888,
                            latitude: 28.5562,
                            TimeWindowStart1: '2026-05-14T23:30:00Z',
                            TimeWindowEnd1: '2026-05-15T12:00:00Z',
                        },
                    ],
                    routes: [
                        {
                            Name: 'Van_01',
                            StartDepotName: 'Dropty_Warehouse',
                            EndDepotName: 'IGI_Airport_T3',
                            StartDepotServiceTime: 10,
                            EndDepotServiceTime: 15,
                            EarliestStartTime: '2026-05-14T23:30:00Z',
                            LatestStartTime: '2026-05-15T00:30:00Z',
                            MaxOrderCount: 4,
                            Capacities: '150',
                            MaxTotalTime: 300,
                            MaxTotalDistance: 200,
                        },
                        {
                            Name: 'Van_02',
                            StartDepotName: 'Dropty_Warehouse',
                            EndDepotName: 'IGI_Airport_T3',
                            StartDepotServiceTime: 10,
                            EndDepotServiceTime: 15,
                            EarliestStartTime: '2026-05-15T00:00:00Z',
                            LatestStartTime: '2026-05-15T01:00:00Z',
                            MaxOrderCount: 4,
                            Capacities: '150',
                            MaxTotalTime: 300,
                            MaxTotalDistance: 200,
                        },
                        {
                            Name: 'Van_03',
                            StartDepotName: 'Dropty_Warehouse',
                            EndDepotName: 'IGI_Airport_T3',
                            StartDepotServiceTime: 10,
                            EndDepotServiceTime: 15,
                            EarliestStartTime: '2026-05-15T00:30:00Z',
                            LatestStartTime: '2026-05-15T01:30:00Z',
                            MaxOrderCount: 4,
                            Capacities: '150',
                            MaxTotalTime: 300,
                            MaxTotalDistance: 200,
                        },
                    ],
                    async: false,
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Optimized routes, stop sequences, unassigned orders and violations',
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Missing or invalid ArcGIS token' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, vrp_dto_1.SolveVrpDto]),
    __metadata("design:returntype", void 0)
], VrpController.prototype, "solveVrp", null);
exports.VrpController = VrpController = __decorate([
    (0, swagger_1.ApiTags)('VRP'),
    (0, common_1.Controller)({ path: 'vrp', version: '1' }),
    __metadata("design:paramtypes", [routing_service_1.RoutingService])
], VrpController);
//# sourceMappingURL=routing.controller.js.map