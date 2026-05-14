import { PassengersService } from '../passengers/passengers.service';
import { VehiclesService } from '../vehicles/vehicles.service';
import { PassengerStatus } from '../passengers/dto/update-passenger.dto';
import { VehicleStatus } from '../vehicles/dto/create-vehicle.dto';
export declare class DashboardService {
    private readonly passengersSvc;
    private readonly vehiclesSvc;
    constructor(passengersSvc: PassengersService, vehiclesSvc: VehiclesService);
    getKpis(): {
        timestamp: string;
        passengers: {
            total: number;
            byStatus: Record<string, number>;
            byAirport: Record<string, number>;
            totalBags: number;
            avgBagsPerPassenger: number;
            pending: number;
            scheduled: number;
            inTransit: number;
            delivered: number;
            failed: number;
        };
        vehicles: {
            total: number;
            byStatus: Record<string, number>;
            available: number;
            onRoute: number;
            totalCapacity: number;
            utilizationPercent: number;
        };
        sla: {
            violated: number;
            atRisk: number;
            violatedPassengers: {
                id: string;
                name: string;
                airport: string;
                boardingTime: string;
                airportDeadline: string;
                minutesOverdue: number;
            }[];
            atRiskPassengers: {
                id: string;
                name: string;
                airport: string;
                boardingTime: string;
                minutesToDeadline: number;
            }[];
        };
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
        minutesToDeadline: number;
        isUrgent: boolean;
    }[];
    getFleetStatus(): {
        id: string;
        name: string;
        type: import("../vehicles/dto/create-vehicle.dto").VehicleType;
        driverName: string;
        status: VehicleStatus;
        currentLoad: number;
        maxCapacityBags: number;
        utilizationPercent: number;
        depotAddress: string;
        depotLongitude: number;
        depotLatitude: number;
        currentLongitude: number | undefined;
        currentLatitude: number | undefined;
        assignedRouteId: string | undefined;
        totalStopsAssigned: number;
        shiftStartTime: string | undefined;
        shiftEndTime: string | undefined;
    }[];
    getAirportTimeline(): {
        airport: string;
        totalPassengers: number;
        totalBags: number;
        deliveries: {
            id: string;
            passengerName: string;
            pnr: string;
            boardingTime: string;
            airportDeadline: string;
            status: PassengerStatus;
            numberOfBags: number;
            minutesToDeadline: number;
        }[];
    }[];
}
