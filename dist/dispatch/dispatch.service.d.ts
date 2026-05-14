import { RoutingService } from '../routing/routing.service';
import { PassengersService } from '../passengers/passengers.service';
import { VehiclesService } from '../vehicles/vehicles.service';
import { DispatchRequestDto, EmergencyInsertDto, ReoptimizeDto } from './dto/dispatch.dto';
export interface DispatchResult {
    dispatchId: string;
    timestamp: string;
    status: 'OPTIMIZED' | 'PARTIAL' | 'FAILED';
    routes: DispatchRoute[];
    unassignedPassengers: string[];
    slaViolations: {
        id: string;
        name: string;
    }[];
    slaAtRisk: {
        id: string;
        name: string;
    }[];
    summary: {
        totalPassengers: number;
        totalVehicles: number;
        totalRoutes: number;
        totalUnassigned: number;
        estimatedCost: number;
        estimatedTotalTime: number;
    };
}
export interface DispatchRoute {
    routeName: string;
    vehicleName: string;
    vehicleId?: string;
    totalTime: number;
    totalDistance: number;
    totalOrders: number;
    stops: DispatchStop[];
}
export interface DispatchStop {
    sequence: number;
    passengerName: string;
    pickupAddress: string;
    arrivalTime?: string;
    departureTime?: string;
    boardingTime: string;
    airportDeadline: string;
    numberOfBags: number;
    airport: string;
}
export declare class DispatchService {
    private readonly routingSvc;
    private readonly passengersSvc;
    private readonly vehiclesSvc;
    private readonly logger;
    constructor(routingSvc: RoutingService, passengersSvc: PassengersService, vehiclesSvc: VehiclesService);
    dispatch(dto: DispatchRequestDto): Promise<DispatchResult>;
    emergencyInsert(dto: EmergencyInsertDto): Promise<DispatchResult>;
    reoptimize(dto: ReoptimizeDto): Promise<DispatchResult>;
    getSlaStatus(): {
        violated: import("../passengers/entities/passenger.entity").Passenger[];
        atRisk: import("../passengers/entities/passenger.entity").Passenger[];
    };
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
}
