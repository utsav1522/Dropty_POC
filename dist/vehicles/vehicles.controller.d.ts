import { VehiclesService, UpdateVehicleDto } from './vehicles.service';
import { CreateVehicleDto, VehicleStatus } from './dto/create-vehicle.dto';
export declare class VehiclesController {
    private readonly service;
    constructor(service: VehiclesService);
    create(dto: CreateVehicleDto): import("./entities/vehicle.entity").Vehicle;
    findAll(status?: VehicleStatus): import("./entities/vehicle.entity").Vehicle[];
    getAvailable(): import("./entities/vehicle.entity").Vehicle[];
    getByCapacity(bags: number): import("./entities/vehicle.entity").Vehicle[];
    findOne(id: string): import("./entities/vehicle.entity").Vehicle;
    update(id: string, dto: UpdateVehicleDto): import("./entities/vehicle.entity").Vehicle;
    remove(id: string): void;
}
