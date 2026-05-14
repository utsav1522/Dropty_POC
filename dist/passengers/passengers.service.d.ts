import { CreatePassengerDto } from './dto/create-passenger.dto';
import { UpdatePassengerDto, PassengerStatus } from './dto/update-passenger.dto';
import { Passenger } from './entities/passenger.entity';
import { ArcgisGeocodeService } from '../arcgis/arcgis-geocode.service';
export declare class PassengersService {
    private readonly geocode;
    private readonly logger;
    private readonly store;
    constructor(geocode: ArcgisGeocodeService);
    create(dto: CreatePassengerDto): Promise<Passenger>;
    findAll(filters?: {
        airport?: string;
        status?: PassengerStatus;
    }): Passenger[];
    findOne(id: string): Passenger;
    update(id: string, dto: UpdatePassengerDto): Promise<Passenger>;
    remove(id: string): void;
    bulkCreate(dtos: CreatePassengerDto[]): Promise<Passenger[]>;
    getByAirportCluster(): Record<string, Passenger[]>;
    detectSlaViolations(): {
        violated: Passenger[];
        atRisk: Passenger[];
    };
}
