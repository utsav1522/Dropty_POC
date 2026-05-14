import { DispatchService } from './dispatch.service';
import { DispatchRequestDto, EmergencyInsertDto, ReoptimizeDto } from './dto/dispatch.dto';
export declare class DispatchController {
    private readonly service;
    constructor(service: DispatchService);
    dispatch(dto: DispatchRequestDto): Promise<import("./dispatch.service").DispatchResult>;
    emergencyInsert(dto: EmergencyInsertDto): Promise<import("./dispatch.service").DispatchResult>;
    reoptimize(dto: ReoptimizeDto): Promise<import("./dispatch.service").DispatchResult>;
    getPriorityQueue(): {
        rank: number;
        id: string;
        passengerName: string;
        pnr: string;
        airport: string;
        boardingTime: string;
        pickupStartTime: string;
        airportDeadline: string;
        numberOfBags: number;
        minutesToDeadline: number;
        isUrgent: boolean;
    }[];
    getSlaStatus(): {
        violated: import("../passengers/entities/passenger.entity").Passenger[];
        atRisk: import("../passengers/entities/passenger.entity").Passenger[];
    };
}
