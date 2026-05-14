import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { ArcgisAuthService } from './arcgis-auth.service';

export interface RouteStop {
  longitude: number;
  latitude: number;
  name?: string;
  /** Earliest arrival time (ISO 8601 or epoch ms) */
  timeWindowStart?: string;
  /** Latest arrival time (ISO 8601 or epoch ms) */
  timeWindowEnd?: string;
}

export interface RouteResult {
  totalTime: number;      // minutes
  totalDistance: number;  // kilometers
  directions: string[];
  geometry: object;
}

@Injectable()
export class ArcgisRouteService {
  private readonly logger = new Logger(ArcgisRouteService.name);

  constructor(
    private readonly auth: ArcgisAuthService,
    private readonly config: ConfigService,
  ) {}

  /**
   * Solve a simple point-to-point or multi-stop route using the
   * ArcGIS Route service (direct request, up to 150 stops).
   *
   * Endpoint: GET /Route/NAServer/Route_World/solve
   */
  async solveRoute(
    stops: RouteStop[],
    options: {
      travelMode?: 'Driving Time' | 'Driving Distance' | 'Trucking Time' | 'Trucking Distance';
      returnDirections?: boolean;
      startTime?: string; // ISO 8601 or 'now'
    } = {},
  ): Promise<RouteResult> {
    const token = await this.auth.getToken();
    const baseUrl = this.config.get<string>('arcgis.routeUrl');

    const stopsParam = stops
      .map((s) => `${s.longitude},${s.latitude}`)
      .join(';');

    const params: Record<string, unknown> = {
      stops: stopsParam,
      f: 'json',
      token,
      returnDirections: options.returnDirections ?? true,
      directionsLanguage: 'en',
      travelMode: JSON.stringify({
        attributeParameterValues: [],
        description: '',
        distanceAttributeName: 'Kilometers',
        id: 'FEgifRtFndKNcJMJ',
        impedanceAttributeName: 'TravelTime',
        name: options.travelMode ?? 'Driving Time',
        restrictionAttributeNames: ['Oneway', 'Avoid Unpaved Roads'],
        simplificationTolerance: 2,
        simplificationToleranceUnits: 'esriMeters',
        timeAttributeName: 'TravelTime',
        type: 'AUTOMOBILE',
        useHierarchy: true,
        uturnAtJunctions: 'esriNFSBAtDeadEndsAndIntersections',
      }),
      startTime: options.startTime ?? 'now',
      outputLines: 'esriNAOutputLineTrueShapeWithMeasure',
    };

    const { data } = await axios.get(`${baseUrl}/solve`, { params });

    if (data.error) {
      throw new Error(`ArcGIS Route error: ${JSON.stringify(data.error)}`);
    }

    const route = data.routes?.features?.[0]?.attributes ?? {};
    const dirs: string[] = (data.directions?.[0]?.features ?? []).map(
      (f: { attributes: { text: string } }) => f.attributes.text,
    );

    return {
      totalTime: route.Total_TravelTime ?? 0,
      totalDistance: route.Total_Kilometers ?? 0,
      directions: dirs,
      geometry: data.routes?.features?.[0]?.geometry ?? {},
    };
  }
}
