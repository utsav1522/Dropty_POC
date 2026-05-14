import { ConfigService } from '@nestjs/config';
import { ArcgisAuthService } from './arcgis-auth.service';
export interface GeocodeResult {
    address: string;
    longitude: number;
    latitude: number;
    score: number;
}
export declare class ArcgisGeocodeService {
    private readonly auth;
    private readonly config;
    private readonly logger;
    constructor(auth: ArcgisAuthService, config: ConfigService);
    geocodeAddress(address: string): Promise<GeocodeResult>;
    geocodeAddressWithToken(address: string, token: string): Promise<GeocodeResult>;
    reverseGeocode(longitude: number, latitude: number): Promise<{
        address: string;
        city: string;
        country: string;
    }>;
    batchGeocode(addresses: string[]): Promise<GeocodeResult[]>;
}
