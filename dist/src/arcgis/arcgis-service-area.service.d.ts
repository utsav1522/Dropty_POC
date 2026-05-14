import { ConfigService } from '@nestjs/config';
import { ArcgisAuthService } from './arcgis-auth.service';
export interface ServiceAreaResult {
    facilityName: string;
    fromBreak: number;
    toBreak: number;
    geometry: object;
}
export declare class ArcgisServiceAreaService {
    private readonly auth;
    private readonly config;
    private readonly logger;
    constructor(auth: ArcgisAuthService, config: ConfigService);
    solveServiceArea(facilities: Array<{
        longitude: number;
        latitude: number;
        name?: string;
    }>, breakValues?: number[], options?: {
        travelMode?: string;
        timeOfDay?: string;
    }): Promise<ServiceAreaResult[]>;
}
