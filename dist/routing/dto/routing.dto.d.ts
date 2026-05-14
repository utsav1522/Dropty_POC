export declare class GeocodeAddressDto {
    address: string;
}
export declare class BatchGeocodeDto {
    addresses: string[];
}
export declare class ReverseGeocodeDto {
    longitude: number;
    latitude: number;
}
export declare class RouteStopDto {
    longitude: number;
    latitude: number;
    name?: string;
    timeWindowStart?: string;
    timeWindowEnd?: string;
}
export declare class SolveRouteDto {
    stops: RouteStopDto[];
    travelMode?: 'Driving Time' | 'Driving Distance' | 'Trucking Time' | 'Trucking Distance';
    startTime?: string;
    returnDirections?: boolean;
}
export declare class ServiceAreaDto {
    facilities: Array<{
        longitude: number;
        latitude: number;
        name?: string;
    }>;
    breakValues?: number[];
    timeOfDay?: string;
}
