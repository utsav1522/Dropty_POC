import { PassengersService } from './passengers.service';
import { CreatePassengerDto } from './dto/create-passenger.dto';
import { UpdatePassengerDto, PassengerStatus } from './dto/update-passenger.dto';
export declare class PassengersController {
    private readonly service;
    constructor(service: PassengersService);
    create(dto: CreatePassengerDto): Promise<import("./entities/passenger.entity").Passenger>;
    bulkCreate(dtos: CreatePassengerDto[]): Promise<import("./entities/passenger.entity").Passenger[]>;
    findAll(airport?: string, status?: PassengerStatus): import("./entities/passenger.entity").Passenger[];
    getClusters(): Record<string, import("./entities/passenger.entity").Passenger[]>;
    slaViolations(): {
        violated: import("./entities/passenger.entity").Passenger[];
        atRisk: import("./entities/passenger.entity").Passenger[];
    };
    findOne(id: string): import("./entities/passenger.entity").Passenger;
    update(id: string, dto: UpdatePassengerDto): Promise<import("./entities/passenger.entity").Passenger>;
    remove(id: string): void;
}
