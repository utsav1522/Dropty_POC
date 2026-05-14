import axios from 'axios';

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

export async function geocodeAddress(
  token: string,
  payload: GeocodeAddressRequest,
): Promise<GeocodeResult> {
  const { data } = await axios.post<GeocodeResult>(
    '/v1/geocode/address',
    payload,
    {
      headers: { Authorization: `Bearer ${token}` },
      timeout: 15_000,
    },
  );
  return data;
}
