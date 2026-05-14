"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VehiclesService = exports.UpdateVehicleDto = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
const create_vehicle_dto_1 = require("./dto/create-vehicle.dto");
const swagger_1 = require("@nestjs/swagger");
const create_vehicle_dto_2 = require("./dto/create-vehicle.dto");
class UpdateVehicleDto extends (0, swagger_1.PartialType)(create_vehicle_dto_2.CreateVehicleDto) {
}
exports.UpdateVehicleDto = UpdateVehicleDto;
let VehiclesService = class VehiclesService {
    store = new Map();
    create(dto) {
        const now = new Date().toISOString();
        const vehicle = {
            id: (0, uuid_1.v4)(),
            ...dto,
            currentLoad: 0,
            totalStopsAssigned: 0,
            status: create_vehicle_dto_1.VehicleStatus.AVAILABLE,
            createdAt: now,
            updatedAt: now,
        };
        this.store.set(vehicle.id, vehicle);
        return vehicle;
    }
    findAll(filters) {
        let list = [...this.store.values()];
        if (filters?.status) {
            list = list.filter((v) => v.status === filters.status);
        }
        return list;
    }
    findOne(id) {
        const v = this.store.get(id);
        if (!v)
            throw new common_1.NotFoundException(`Vehicle ${id} not found`);
        return v;
    }
    update(id, dto) {
        const existing = this.findOne(id);
        Object.assign(existing, dto, { updatedAt: new Date().toISOString() });
        this.store.set(id, existing);
        return existing;
    }
    remove(id) {
        if (!this.store.has(id))
            throw new common_1.NotFoundException(`Vehicle ${id} not found`);
        this.store.delete(id);
    }
    getAvailable() {
        return this.findAll({ status: create_vehicle_dto_1.VehicleStatus.AVAILABLE });
    }
    updateLocation(id, longitude, latitude) {
        return this.update(id, {
            status: create_vehicle_dto_1.VehicleStatus.ON_ROUTE,
        });
    }
    getVehiclesWithCapacity(bags) {
        return this.findAll().filter((v) => v.status === create_vehicle_dto_1.VehicleStatus.AVAILABLE &&
            v.maxCapacityBags - v.currentLoad >= bags);
    }
};
exports.VehiclesService = VehiclesService;
exports.VehiclesService = VehiclesService = __decorate([
    (0, common_1.Injectable)()
], VehiclesService);
//# sourceMappingURL=vehicles.service.js.map