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
var DispatchService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DispatchService = void 0;
const common_1 = require("@nestjs/common");
const routing_service_1 = require("../routing/routing.service");
const passengers_service_1 = require("../passengers/passengers.service");
const vehicles_service_1 = require("../vehicles/vehicles.service");
const update_passenger_dto_1 = require("../passengers/dto/update-passenger.dto");
const create_vehicle_dto_1 = require("../vehicles/dto/create-vehicle.dto");
let DispatchService = DispatchService_1 = class DispatchService {
    routingSvc;
    passengersSvc;
    vehiclesSvc;
    logger = new common_1.Logger(DispatchService_1.name);
    constructor(routingSvc, passengersSvc, vehiclesSvc) {
        this.routingSvc = routingSvc;
        this.passengersSvc = passengersSvc;
        this.vehiclesSvc = vehiclesSvc;
    }
    async dispatch(dto) {
        this.logger.log('Starting smart dispatch cycle');
        const vrpResult = await this.routingSvc.solveVrpFromPassengers({
            passengerIds: dto.passengerIds,
            vehicleIds: dto.vehicleIds,
            async: dto.async,
            defaultServiceTimeMinutes: dto.defaultServiceTimeMinutes,
        });
        const { vrpResult: vr, summary: vrSummary } = vrpResult;
        const passengers = this.passengersSvc.findAll();
        const passengerMap = new Map(passengers.map((p) => [p.id, p]));
        const routes = vr.routes.map((r) => ({
            routeName: r.routeName,
            vehicleName: r.vehicleName,
            totalTime: r.totalTime,
            totalDistance: r.totalDistance,
            totalOrders: r.totalOrders,
            stops: r.stops.map((s, idx) => {
                const p = passengerMap.get(s.stopName);
                return {
                    sequence: idx + 1,
                    passengerName: p?.passengerName ?? s.stopName,
                    pickupAddress: p?.pickupAddress ?? '',
                    arrivalTime: s.arrivalTime,
                    departureTime: s.departureTime,
                    boardingTime: p?.boardingTime ?? '',
                    airportDeadline: p?.airportDeadline ?? '',
                    numberOfBags: p?.numberOfBags ?? 0,
                    airport: p?.airport ?? '',
                };
            }),
        }));
        const assignedIds = new Set(routes.flatMap((r) => r.stops.map((s) => s.passengerName)));
        for (const p of passengers) {
            if (p.status === update_passenger_dto_1.PassengerStatus.PENDING) {
                const isAssigned = routes.some((r) => r.stops.some((s) => s.passengerName === p.passengerName || s.passengerName === p.id));
                if (isAssigned) {
                    await this.passengersSvc.update(p.id, { status: update_passenger_dto_1.PassengerStatus.SCHEDULED });
                }
            }
        }
        const dispatchId = `DISPATCH-${Date.now()}`;
        const estimatedTotalTime = routes.reduce((sum, r) => sum + r.totalTime, 0);
        const estimatedCost = routes.reduce((sum, r) => sum + r.totalTime * 1 + r.totalDistance * 1, 0);
        return {
            dispatchId,
            timestamp: new Date().toISOString(),
            status: vrSummary.unassignedOrders.length === 0 ? 'OPTIMIZED' : 'PARTIAL',
            routes,
            unassignedPassengers: vrSummary.unassignedOrders,
            slaViolations: vrSummary.slaViolated,
            slaAtRisk: vrSummary.slaAtRisk,
            summary: {
                totalPassengers: vrSummary.totalPassengers,
                totalVehicles: vrSummary.totalVehicles,
                totalRoutes: routes.length,
                totalUnassigned: vrSummary.unassignedOrders.length,
                estimatedCost: Math.round(estimatedCost),
                estimatedTotalTime: Math.round(estimatedTotalTime),
            },
        };
    }
    async emergencyInsert(dto) {
        this.logger.log(`Emergency insert for passenger ${dto.passengerId}`);
        const passenger = this.passengersSvc.findOne(dto.passengerId);
        if (!passenger.longitude || !passenger.latitude) {
            throw new common_1.BadRequestException('Passenger must be geocoded before emergency insertion');
        }
        const vehicleIds = dto.preferredVehicleId
            ? [dto.preferredVehicleId]
            : this.vehiclesSvc
                .getVehiclesWithCapacity(passenger.numberOfBags)
                .map((v) => v.id);
        if (!vehicleIds.length) {
            throw new common_1.BadRequestException('No vehicle with sufficient capacity for emergency insertion');
        }
        return this.dispatch({
            passengerIds: [dto.passengerId],
            vehicleIds,
            defaultServiceTimeMinutes: 8,
        });
    }
    async reoptimize(dto) {
        this.logger.log('Re-optimization triggered');
        if (dto.brokenVehicleId) {
            this.logger.warn(`Vehicle ${dto.brokenVehicleId} marked MAINTENANCE`);
            this.vehiclesSvc.update(dto.brokenVehicleId, {
                status: create_vehicle_dto_1.VehicleStatus.MAINTENANCE,
            });
        }
        const scheduled = this.passengersSvc.findAll({
            status: update_passenger_dto_1.PassengerStatus.SCHEDULED,
        });
        for (const p of scheduled) {
            await this.passengersSvc.update(p.id, { status: update_passenger_dto_1.PassengerStatus.PENDING });
        }
        return this.dispatch({ async: dto.async });
    }
    getSlaStatus() {
        return this.passengersSvc.detectSlaViolations();
    }
    getPriorityQueue() {
        const passengers = this.passengersSvc.findAll({
            status: update_passenger_dto_1.PassengerStatus.PENDING,
        });
        return passengers.map((p, idx) => ({
            rank: idx + 1,
            id: p.id,
            passengerName: p.passengerName,
            pnr: p.pnr,
            airport: p.airport,
            boardingTime: p.boardingTime,
            pickupStartTime: p.pickupStartTime,
            airportDeadline: p.airportDeadline,
            numberOfBags: p.numberOfBags,
            minutesToDeadline: Math.round((new Date(p.airportDeadline).getTime() - Date.now()) / 60000),
            isUrgent: new Date(p.airportDeadline).getTime() - Date.now() < 90 * 60 * 1000,
        }));
    }
};
exports.DispatchService = DispatchService;
exports.DispatchService = DispatchService = DispatchService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [routing_service_1.RoutingService,
        passengers_service_1.PassengersService,
        vehicles_service_1.VehiclesService])
], DispatchService);
//# sourceMappingURL=dispatch.service.js.map