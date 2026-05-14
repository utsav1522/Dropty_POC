import { ConfigService } from '@nestjs/config';
import { ArcgisAuthService } from './arcgis-auth.service';
export interface RouteStop {
    longitude: number;
    latitude: number;
    name?: string;
    timeWindowStart?: string;
    timeWindowEnd?: string;
}
export interface RouteResult {
    totalTime: number;
    totalDistance: number;
    directions: string[];
    geometry: object;
}
export declare class ArcgisRouteService {
    private readonly auth;
    private readonly config;
    private readonly logger;
    constructor(auth: ArcgisAuthService, config: ConfigService);
    solveRoute(stops: RouteStop[], options?: {
        travelMode?: 'Driving Time' | 'Driving Distance' | 'Trucking Time' | 'Trucking Distance';
        returnDirections?: boolean;
        startTime?: string;
    }): Promise<RouteResult>;
}
