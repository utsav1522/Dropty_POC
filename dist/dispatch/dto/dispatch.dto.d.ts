export declare class DispatchRequestDto {
    passengerIds?: string[];
    vehicleIds?: string[];
    async?: boolean;
    defaultServiceTimeMinutes?: number;
}
export declare class EmergencyInsertDto {
    passengerId: string;
    preferredVehicleId?: string;
}
export declare class ReoptimizeDto {
    brokenVehicleId?: string;
    async?: boolean;
}
