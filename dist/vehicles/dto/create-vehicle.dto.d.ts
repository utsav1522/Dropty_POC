export declare enum VehicleType {
    VAN = "VAN",
    TRUCK = "TRUCK",
    SEDAN = "SEDAN",
    MOTORCYCLE = "MOTORCYCLE"
}
export declare enum VehicleStatus {
    AVAILABLE = "AVAILABLE",
    ON_ROUTE = "ON_ROUTE",
    IDLE = "IDLE",
    MAINTENANCE = "MAINTENANCE",
    OFFLINE = "OFFLINE"
}
export declare class CreateVehicleDto {
    name: string;
    type: VehicleType;
    maxCapacityBags: number;
    driverName: string;
    driverPhone?: string;
    depotLongitude: number;
    depotLatitude: number;
    depotAddress: string;
    shiftStartTime?: string;
    shiftEndTime?: string;
    maxShiftHours?: number;
}
