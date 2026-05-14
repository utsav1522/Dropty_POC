import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { ArcgisAuthService } from './arcgis-auth.service';

export interface ServiceAreaResult {
  facilityName: string;
  fromBreak: number;
  toBreak: number;
  geometry: object;
}

@Injectable()
export class ArcgisServiceAreaService {
  private readonly logger = new Logger(ArcgisServiceAreaService.name);

  constructor(
    private readonly auth: ArcgisAuthService,
    private readonly config: ConfigService,
  ) {}

  /**
   * Compute drive-time reachability polygons (isochrones) from a set of
   * facility locations using ArcGIS Service Area (Network Analysis).
   *
   * Endpoint: GET /ServiceAreas/NAServer/ServiceArea_World/solveServiceArea
   *
   * @param facilities  Array of {lon, lat, name} objects
   * @param breakValues Drive-time break values in minutes, e.g. [15, 30, 60]
   */
  async solveServiceArea(
    facilities: Array<{ longitude: number; latitude: number; name?: string }>,
    breakValues: number[] = [15, 30, 60],
    options: {
      travelMode?: string;
      timeOfDay?: string; // ISO 8601
    } = {},
  ): Promise<ServiceAreaResult[]> {
    const token = await this.auth.getToken();
    const baseUrl = this.config.get<string>('arcgis.serviceAreaUrl');

    const facilitiesParam = facilities
      .map((f) => `${f.longitude},${f.latitude}`)
      .join(';');

    const params: Record<string, unknown> = {
      facilities: facilitiesParam,
      defaultBreaks: breakValues.join(','),
      f: 'json',
      token,
      returnPolygons: true,
      outputPolygons: 'esriNAOutputPolygonDetailed',
      travelDirection: 'esriNATravelDirectionFromFacility',
      timeOfDay: options.timeOfDay ?? null,
    };

    const { data } = await axios.get(`${baseUrl}/solveServiceArea`, {
      params,
    });

    if (data.error) {
      throw new Error(`Service area error: ${JSON.stringify(data.error)}`);
    }

    return (data.saPolygons?.features ?? []).map(
      (f: { attributes: Record<string, unknown>; geometry: object }) => ({
        facilityName: String(f.attributes.Name ?? facilities[Number(f.attributes.FacilityID) - 1]?.name ?? ''),
        fromBreak: Number(f.attributes.FromBreak ?? 0),
        toBreak: Number(f.attributes.ToBreak ?? 0),
        geometry: f.geometry,
      }),
    );
  }
}
