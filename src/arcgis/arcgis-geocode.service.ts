import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { ArcgisAuthService } from './arcgis-auth.service';

export interface GeocodeResult {
  address: string;
  longitude: number;
  latitude: number;
  score: number;
}

@Injectable()
export class ArcgisGeocodeService {
  private readonly logger = new Logger(ArcgisGeocodeService.name);

  constructor(
    private readonly auth: ArcgisAuthService,
    private readonly config: ConfigService,
  ) {}

  /**
   * Geocode a single address using ArcGIS World Geocoding Service.
   * Returns the top-ranked candidate.
   */
  async geocodeAddress(address: string): Promise<GeocodeResult> {
    const token = await this.auth.getToken();
    return this.geocodeAddressWithToken(address, token);
  }

  /**
   * Geocode using a caller-supplied token (e.g. from a Bearer header).
   */
  async geocodeAddressWithToken(
    address: string,
    token: string,
  ): Promise<GeocodeResult> {
    const baseUrl = this.config.get<string>('arcgis.geocodeUrl');

    const { data } = await axios.get(`${baseUrl}/findAddressCandidates`, {
      params: {
        SingleLine: address,
        outFields: 'Match_addr,Addr_type',
        maxLocations: 1,
        f: 'json',
        token,
      },
    });

    if (!data.candidates?.length) {
      throw new BadRequestException(`Cannot geocode address: "${address}"`);
    }

    const top = data.candidates[0];
    return {
      address: top.address,
      longitude: top.location.x,
      latitude: top.location.y,
      score: top.score,
    };
  }

  /**
   * Reverse geocode a coordinate pair.
   */
  async reverseGeocode(
    longitude: number,
    latitude: number,
  ): Promise<{ address: string; city: string; country: string }> {
    const token = await this.auth.getToken();
    const baseUrl = this.config.get<string>('arcgis.geocodeUrl');

    const { data } = await axios.get(`${baseUrl}/reverseGeocode`, {
      params: {
        location: `${longitude},${latitude}`,
        f: 'json',
        token,
      },
    });

    if (data.error) {
      throw new BadRequestException('Reverse geocode failed');
    }

    return {
      address: data.address?.Match_addr ?? '',
      city: data.address?.City ?? '',
      country: data.address?.CountryCode ?? '',
    };
  }

  /**
   * Batch geocode multiple addresses.
   */
  async batchGeocode(addresses: string[]): Promise<GeocodeResult[]> {
    return Promise.all(addresses.map((a) => this.geocodeAddress(a)));
  }
}
