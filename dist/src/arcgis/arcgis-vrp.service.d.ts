import { ConfigService } from '@nestjs/config';
import { ArcgisAuthService } from './arcgis-auth.service';
export interface VrpOrder {
    Name: string;
    longitude?: number;
    latitude?: number;
    ServiceTime?: number;
    TimeWindowStart1?: string | number;
    TimeWindowEnd1?: string | number;
    MaxViolationTime1?: number;
    DeliveryQuantities?: string;
    Priority?: number;
    boardingTime?: string;
}
export interface VrpDepot {
    Name: string;
    longitude: number;
    latitude: number;
    TimeWindowStart1?: string | number;
    TimeWindowEnd1?: string | number;
}
export interface VrpRoute {
    Name: string;
    StartDepotName: string;
    EndDepotName: string;
    StartDepotServiceTime?: number;
    EndDepotServiceTime?: number;
    EarliestStartTime?: string | number;
    LatestStartTime?: string | number;
    Capacities?: string;
    MaxOrderCount?: number;
    MaxTotalTime?: number;
    MaxTotalDistance?: number;
    CostPerUnitTime?: number;
    CostPerUnitDistance?: number;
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
export declare class ArcgisVrpService {
    private readonly auth;
    private readonly config;
    private readonly logger;
    private readonly POLL_INTERVAL_MS;
    private readonly MAX_POLL_ATTEMPTS;
    constructor(auth: ArcgisAuthService, config: ConfigService);
    solveVrp(orders: VrpOrder[], depots: VrpDepot[], routes: VrpRoute[], options?: Record<string, unknown>, token?: string): Promise<VrpSolveResult>;
    submitVrpJob(orders: VrpOrder[], depots: VrpDepot[], routes: VrpRoute[], options?: Record<string, unknown>, token?: string): Promise<VrpSolveResult>;
    private toEpochMs;
    private buildVrpPayload;
    private pollJob;
    private parseResult;
}
