import type { Request } from 'express';
import { ArcgisGeocodeService } from '../arcgis/arcgis-geocode.service';
import { GeocodeAddressDto } from './dto/geocode-address.dto';
export declare class GeocodeController {
    private readonly geocodeSvc;
    constructor(geocodeSvc: ArcgisGeocodeService);
    geocodeAddress(dto: GeocodeAddressDto, req: Request): Promise<import("../arcgis/arcgis-geocode.service").GeocodeResult>;
}
