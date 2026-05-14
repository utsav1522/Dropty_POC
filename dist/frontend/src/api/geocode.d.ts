export interface GeocodeAddressRequest {
    address: string;
    district?: string;
    city: string;
    state: string;
    country?: string;
    pinCode?: string;
}
export interface GeocodeResult {
    address: string;
    longitude: number;
    latitude: number;
    score: number;
}
export declare function geocodeAddress(token: string, payload: GeocodeAddressRequest): Promise<GeocodeResult>;
