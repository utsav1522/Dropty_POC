import { VehicleType, VehicleStatus } from '../dto/create-vehicle.dto';
export declare class Vehicle {
    id: string;
    name: string;
    type: VehicleType;
    maxCapacityBags: number;
    currentLoad: number;
    driverName: string;
    driverPhone?: string;
    depotLongitude: number;
    depotLatitude: number;
    depotAddress: string;
    shiftStartTime?: string;
    shiftEndTime?: string;
    maxShiftHours?: number;
    status: VehicleStatus;
    currentLongitude?: number;
    currentLatitude?: number;
    assignedRouteId?: string;
    totalStopsAssigned: number;
    createdAt: string;
    updatedAt: string;
}
