export declare class VrpOrderDto {
    Name: string;
    longitude: number;
    latitude: number;
    ServiceTime?: number;
    TimeWindowStart1?: string;
    TimeWindowEnd1?: string;
    MaxViolationTime1?: number;
    DeliveryQuantities?: string;
    Priority?: number;
    boardingTime?: string;
}
export declare class VrpDepotDto {
    Name: string;
    longitude: number;
    latitude: number;
    TimeWindowStart1?: string;
    TimeWindowEnd1?: string;
}
export declare class VrpRouteDto {
    Name: string;
    StartDepotName: string;
    EndDepotName: string;
    StartDepotServiceTime?: number;
    EndDepotServiceTime?: number;
    EarliestStartTime?: string;
    LatestStartTime?: string;
    Capacities?: string;
    MaxOrderCount?: number;
    MaxTotalTime?: number;
    MaxTotalDistance?: number;
}
export declare class SolveVrpDto {
    orders: VrpOrderDto[];
    depots: VrpDepotDto[];
    routes: VrpRouteDto[];
    async?: boolean;
}
