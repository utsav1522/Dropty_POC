export interface LoginRequest {
    username: string;
    password: string;
}
export interface LoginResponse {
    token: string;
    expires: number;
    expiresIn: string;
}
export interface VrpOrder {
    Name: string;
    longitude: number;
    latitude: number;
    ServiceTime?: number;
    boardingTime?: string;
    MaxViolationTime1?: number;
    DeliveryQuantities?: string;
}
export interface VrpDepot {
    Name: string;
    longitude: number;
    latitude: number;
    TimeWindowStart1?: string;
    TimeWindowEnd1?: string;
}
export interface VrpRoute {
    Name: string;
    StartDepotName: string;
    EndDepotName: string;
    EarliestStartTime?: string;
    LatestStartTime?: string;
    Capacities?: string;
    MaxOrderCount?: number;
    MaxTotalTime?: number;
    MaxTotalDistance?: number;
    StartDepotServiceTime?: number;
    EndDepotServiceTime?: number;
}
export interface SolveVrpRequest {
    orders: VrpOrder[];
    depots: VrpDepot[];
    routes: VrpRoute[];
    async?: boolean;
}
export interface VrpResultStop {
    orderName: string;
    sequence: number;
    arriveTime: string;
    departTime: string;
    waitTime: number;
    violationTime: number;
}
export interface VrpResultRoute {
    routeName: string;
    totalTime: number;
    totalTravelTime: number;
    totalDistance: number;
    totalOrders: number;
    startTime: string;
    endTime: string;
    stops: VrpResultStop[];
    routeGeometry: {
        paths: number[][][];
    } | null;
}
export interface VrpSolveResult {
    jobId?: string;
    status: string;
    routes: VrpResultRoute[];
    unassignedOrders: string[];
    messages: string[];
}
export declare const ROUTE_COLORS: string[];
