import { PassengerStatus } from '../dto/update-passenger.dto';
export declare class Passenger {
    id: string;
    passengerName: string;
    pickupAddress: string;
    boardingTime: string;
    flightDepartureTime: string;
    numberOfBags: number;
    airport: string;
    pnr: string;
    phoneNumber?: string;
    email?: string;
    pickupNotes?: string;
    pickupStartTime: string;
    airportDeadline: string;
    pickupEndTime?: string;
    priority: number;
    longitude?: number;
    latitude?: number;
    geocodeScore?: number;
    assignedVehicleId?: string;
    assignedRouteId?: string;
    estimatedPickupTime?: string;
    estimatedArrivalAtAirport?: string;
    status: PassengerStatus;
    createdAt: string;
    updatedAt: string;
}
