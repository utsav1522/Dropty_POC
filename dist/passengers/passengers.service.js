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
var PassengersService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PassengersService = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
const update_passenger_dto_1 = require("./dto/update-passenger.dto");
const arcgis_geocode_service_1 = require("../arcgis/arcgis-geocode.service");
let PassengersService = PassengersService_1 = class PassengersService {
    geocode;
    logger = new common_1.Logger(PassengersService_1.name);
    store = new Map();
    constructor(geocode) {
        this.geocode = geocode;
    }
    async create(dto) {
        const boarding = new Date(dto.boardingTime);
        if (isNaN(boarding.getTime())) {
            throw new common_1.BadRequestException('Invalid boardingTime format');
        }
        const pickupStart = new Date(boarding.getTime() - 6 * 60 * 60 * 1000);
        const airportDeadline = new Date(boarding.getTime() - 2 * 60 * 60 * 1000);
        let longitude;
        let latitude;
        let geocodeScore;
        try {
            const geo = await this.geocode.geocodeAddress(dto.pickupAddress);
            longitude = geo.longitude;
            latitude = geo.latitude;
            geocodeScore = geo.score;
            this.logger.log(`Geocoded "${dto.pickupAddress}" → (${longitude}, ${latitude}) score=${geocodeScore}`);
        }
        catch (err) {
            this.logger.warn(`Geocoding failed for "${dto.pickupAddress}": ${err.message}`);
        }
        const now = new Date().toISOString();
        const passenger = {
            id: (0, uuid_1.v4)(),
            ...dto,
            pickupStartTime: pickupStart.toISOString(),
            airportDeadline: airportDeadline.toISOString(),
            priority: boarding.getTime(),
            longitude,
            latitude,
            geocodeScore,
            status: update_passenger_dto_1.PassengerStatus.PENDING,
            createdAt: now,
            updatedAt: now,
        };
        this.store.set(passenger.id, passenger);
        return passenger;
    }
    findAll(filters) {
        let list = [...this.store.values()];
        if (filters?.airport) {
            list = list.filter((p) => p.airport.toUpperCase() === filters.airport.toUpperCase());
        }
        if (filters?.status) {
            list = list.filter((p) => p.status === filters.status);
        }
        return list.sort((a, b) => a.priority - b.priority);
    }
    findOne(id) {
        const p = this.store.get(id);
        if (!p)
            throw new common_1.NotFoundException(`Passenger ${id} not found`);
        return p;
    }
    async update(id, dto) {
        const existing = this.findOne(id);
        if (dto.boardingTime && dto.boardingTime !== existing.boardingTime) {
            const boarding = new Date(dto.boardingTime);
            existing.pickupStartTime = new Date(boarding.getTime() - 6 * 60 * 60 * 1000).toISOString();
            existing.airportDeadline = new Date(boarding.getTime() - 2 * 60 * 60 * 1000).toISOString();
            existing.priority = boarding.getTime();
        }
        if (dto.pickupAddress && dto.pickupAddress !== existing.pickupAddress) {
            try {
                const geo = await this.geocode.geocodeAddress(dto.pickupAddress);
                existing.longitude = geo.longitude;
                existing.latitude = geo.latitude;
                existing.geocodeScore = geo.score;
            }
            catch (err) {
                this.logger.warn(`Re-geocoding failed: ${err.message}`);
            }
        }
        Object.assign(existing, dto, { updatedAt: new Date().toISOString() });
        this.store.set(id, existing);
        return existing;
    }
    remove(id) {
        if (!this.store.has(id))
            throw new common_1.NotFoundException(`Passenger ${id} not found`);
        this.store.delete(id);
    }
    async bulkCreate(dtos) {
        return Promise.all(dtos.map((dto) => this.create(dto)));
    }
    getByAirportCluster() {
        const all = this.findAll();
        return all.reduce((acc, p) => {
            const key = p.airport.toUpperCase();
            if (!acc[key])
                acc[key] = [];
            acc[key].push(p);
            return acc;
        }, {});
    }
    detectSlaViolations() {
        const now = Date.now();
        const violated = [];
        const atRisk = [];
        for (const p of this.store.values()) {
            if (p.status === update_passenger_dto_1.PassengerStatus.DELIVERED || p.status === update_passenger_dto_1.PassengerStatus.FAILED) {
                continue;
            }
            const deadline = new Date(p.airportDeadline).getTime();
            const pickupStart = new Date(p.pickupStartTime).getTime();
            const windowEnd = p.pickupEndTime ? new Date(p.pickupEndTime).getTime() : pickupStart + 3 * 60 * 60 * 1000;
            if (deadline < now) {
                violated.push(p);
            }
            else if (windowEnd - now < 30 * 60 * 1000) {
                atRisk.push(p);
            }
        }
        return { violated, atRisk };
    }
};
exports.PassengersService = PassengersService;
exports.PassengersService = PassengersService = PassengersService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [arcgis_geocode_service_1.ArcgisGeocodeService])
], PassengersService);
//# sourceMappingURL=passengers.service.js.map