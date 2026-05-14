import { CreateVehicleDto, VehicleStatus } from './dto/create-vehicle.dto';
import { Vehicle } from './entities/vehicle.entity';
declare const UpdateVehicleDto_base: import("@nestjs/common").Type<Partial<CreateVehicleDto>>;
export declare class UpdateVehicleDto extends UpdateVehicleDto_base {
}
export declare class VehiclesService {
    private readonly store;
    create(dto: CreateVehicleDto): Vehicle;
    findAll(filters?: {
        status?: VehicleStatus;
    }): Vehicle[];
    findOne(id: string): Vehicle;
    update(id: string, dto: Partial<CreateVehicleDto> & {
        status?: VehicleStatus;
    }): Vehicle;
    remove(id: string): void;
    getAvailable(): Vehicle[];
    updateLocation(id: string, longitude: number, latitude: number): Vehicle;
    getVehiclesWithCapacity(bags: number): Vehicle[];
}
export {};
