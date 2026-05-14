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
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const passengers_service_1 = require("../passengers/passengers.service");
const vehicles_service_1 = require("../vehicles/vehicles.service");
const update_passenger_dto_1 = require("../passengers/dto/update-passenger.dto");
const create_vehicle_dto_1 = require("../vehicles/dto/create-vehicle.dto");
let DashboardService = class DashboardService {
    passengersSvc;
    vehiclesSvc;
    constructor(passengersSvc, vehiclesSvc) {
        this.passengersSvc = passengersSvc;
        this.vehiclesSvc = vehiclesSvc;
    }
    getKpis() {
        const passengers = this.passengersSvc.findAll();
        const vehicles = this.vehiclesSvc.findAll();
        const sla = this.passengersSvc.detectSlaViolations();
        const byStatus = passengers.reduce((acc, p) => {
            acc[p.status] = (acc[p.status] ?? 0) + 1;
            return acc;
        }, {});
        const byAirport = passengers.reduce((acc, p) => {
            acc[p.airport] = (acc[p.airport] ?? 0) + 1;
            return acc;
        }, {});
        const totalBags = passengers.reduce((sum, p) => sum + p.numberOfBags, 0);
        const avgBagsPerPassenger = passengers.length
            ? +(totalBags / passengers.length).toFixed(2)
            : 0;
        const vehicleByStatus = vehicles.reduce((acc, v) => {
            acc[v.status] = (acc[v.status] ?? 0) + 1;
            return acc;
        }, {});
        return {
            timestamp: new Date().toISOString(),
            passengers: {
                total: passengers.length,
                byStatus,
                byAirport,
                totalBags,
                avgBagsPerPassenger,
                pending: byStatus[update_passenger_dto_1.PassengerStatus.PENDING] ?? 0,
                scheduled: byStatus[update_passenger_dto_1.PassengerStatus.SCHEDULED] ?? 0,
                inTransit: byStatus[update_passenger_dto_1.PassengerStatus.IN_TRANSIT] ?? 0,
                delivered: byStatus[update_passenger_dto_1.PassengerStatus.DELIVERED] ?? 0,
                failed: byStatus[update_passenger_dto_1.PassengerStatus.FAILED] ?? 0,
            },
            vehicles: {
                total: vehicles.length,
                byStatus: vehicleByStatus,
                available: vehicleByStatus[create_vehicle_dto_1.VehicleStatus.AVAILABLE] ?? 0,
                onRoute: vehicleByStatus[create_vehicle_dto_1.VehicleStatus.ON_ROUTE] ?? 0,
                totalCapacity: vehicles.reduce((s, v) => s + v.maxCapacityBags, 0),
                utilizationPercent: vehicles.length
                    ? +((vehicles.reduce((s, v) => s + v.currentLoad, 0) /
                        vehicles.reduce((s, v) => s + v.maxCapacityBags, 1)) *
                        100).toFixed(1)
                    : 0,
            },
            sla: {
                violated: sla.violated.length,
                atRisk: sla.atRisk.length,
                violatedPassengers: sla.violated.map((p) => ({
                    id: p.id,
                    name: p.passengerName,
                    airport: p.airport,
                    boardingTime: p.boardingTime,
                    airportDeadline: p.airportDeadline,
                    minutesOverdue: Math.round((Date.now() - new Date(p.airportDeadline).getTime()) / 60000),
                })),
                atRiskPassengers: sla.atRisk.map((p) => ({
                    id: p.id,
                    name: p.passengerName,
                    airport: p.airport,
                    boardingTime: p.boardingTime,
                    minutesToDeadline: Math.round((new Date(p.airportDeadline).getTime() - Date.now()) / 60000),
                })),
            },
        };
    }
    getPriorityQueue() {
        return this.passengersSvc.findAll({ status: update_passenger_dto_1.PassengerStatus.PENDING }).map((p, i) => ({
            rank: i + 1,
            id: p.id,
            passengerName: p.passengerName,
            pnr: p.pnr,
            airport: p.airport,
            boardingTime: p.boardingTime,
            pickupStartTime: p.pickupStartTime,
            airportDeadline: p.airportDeadline,
            minutesToDeadline: Math.round((new Date(p.airportDeadline).getTime() - Date.now()) / 60000),
            isUrgent: new Date(p.airportDeadline).getTime() - Date.now() < 90 * 60 * 1000,
        }));
    }
    getFleetStatus() {
        return this.vehiclesSvc.findAll().map((v) => ({
            id: v.id,
            name: v.name,
            type: v.type,
            driverName: v.driverName,
            status: v.status,
            currentLoad: v.currentLoad,
            maxCapacityBags: v.maxCapacityBags,
            utilizationPercent: +((v.currentLoad / v.maxCapacityBags) * 100).toFixed(1),
            depotAddress: v.depotAddress,
            depotLongitude: v.depotLongitude,
            depotLatitude: v.depotLatitude,
            currentLongitude: v.currentLongitude,
            currentLatitude: v.currentLatitude,
            assignedRouteId: v.assignedRouteId,
            totalStopsAssigned: v.totalStopsAssigned,
            shiftStartTime: v.shiftStartTime,
            shiftEndTime: v.shiftEndTime,
        }));
    }
    getAirportTimeline() {
        const passengers = this.passengersSvc.findAll();
        const byAirport = this.passengersSvc.getByAirportCluster();
        return Object.entries(byAirport).map(([airport, pList]) => ({
            airport,
            totalPassengers: pList.length,
            totalBags: pList.reduce((s, p) => s + p.numberOfBags, 0),
            deliveries: pList
                .sort((a, b) => new Date(a.airportDeadline).getTime() - new Date(b.airportDeadline).getTime())
                .map((p) => ({
                id: p.id,
                passengerName: p.passengerName,
                pnr: p.pnr,
                boardingTime: p.boardingTime,
                airportDeadline: p.airportDeadline,
                status: p.status,
                numberOfBags: p.numberOfBags,
                minutesToDeadline: Math.round((new Date(p.airportDeadline).getTime() - Date.now()) / 60000),
            })),
        }));
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [passengers_service_1.PassengersService,
        vehicles_service_1.VehiclesService])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map