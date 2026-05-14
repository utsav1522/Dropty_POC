import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { ArcgisAuthService } from './arcgis-auth.service';

// ─── Input types ──────────────────────────────────────────────────────────────

export interface VrpOrder {
  Name: string;
  longitude?: number;
  latitude?: number;
  ServiceTime?: number;
  TimeWindowStart1?: string | number;
  TimeWindowEnd1?: string | number;
  MaxViolationTime1?: number;
  DeliveryQuantities?: string;
  Priority?: number;
  boardingTime?: string;
}

export interface VrpDepot {
  Name: string;
  longitude: number;
  latitude: number;
  TimeWindowStart1?: string | number;
  TimeWindowEnd1?: string | number;
}

export interface VrpRoute {
  Name: string;
  StartDepotName: string;
  EndDepotName: string;
  StartDepotServiceTime?: number;
  EndDepotServiceTime?: number;
  EarliestStartTime?: string | number;
  LatestStartTime?: string | number;
  Capacities?: string;
  MaxOrderCount?: number;
  MaxTotalTime?: number;
  MaxTotalDistance?: number;
  CostPerUnitTime?: number;
  CostPerUnitDistance?: number;
}

// ─── Result types ─────────────────────────────────────────────────────────────

export interface VrpResultStop {
  orderName: string;
  sequence: number;
  arriveTime: string;
  departTime: string;
  waitTime: number;
  violationTime: number;
}

export interface VrpResultRoute {
  routeName: string;
  totalTime: number;
  totalTravelTime: number;
  totalDistance: number;
  totalOrders: number;
  startTime: string;
  endTime: string;
  stops: VrpResultStop[];
  /** Polyline geometry returned when populate_route_lines=true */
  routeGeometry: { paths: number[][][] } | null;
}

export interface VrpSolveResult {
  jobId?: string;
  status: string;
  routes: VrpResultRoute[];
  unassignedOrders: string[];
  messages: string[];
}

// ─── FeatureSet feature shapes (for typing) ──────────────────────────────────

interface ArcGISFeature {
  geometry?: { x: number; y: number } | { paths: number[][][] };
  attributes: Record<string, unknown>;
}

interface ArcGISFeatureSet {
  features?: ArcGISFeature[];
}

interface GPResult {
  paramName: string;
  value: ArcGISFeatureSet;
}

interface GPExecuteResponse {
  results?: GPResult[];
  messages?: Array<{ type: string; description: string }>;
}

@Injectable()
export class ArcgisVrpService {
  private readonly logger = new Logger(ArcgisVrpService.name);
  private readonly POLL_INTERVAL_MS = 4000;
  private readonly MAX_POLL_ATTEMPTS = 60; // 4 min max

  constructor(
    private readonly auth: ArcgisAuthService,
    private readonly config: ConfigService,
  ) {}

  // ─── Public API ────────────────────────────────────────────────────────────

  /**
   * Solve VRP synchronously by delegating to submitVrpJob + poll.
   * Works for any number of routes/orders.
   */
  async solveVrp(
    orders: VrpOrder[],
    depots: VrpDepot[],
    routes: VrpRoute[],
    options: Record<string, unknown> = {},
    token?: string,
  ): Promise<VrpSolveResult> {
    return this.submitVrpJob(orders, depots, routes, options, token);
  }

  /**
   * Submit an asynchronous VRP job and poll until completion.
   * ArcGIS endpoint: POST .../SolveVehicleRoutingProblem/submitJob
   */
  async submitVrpJob(
    orders: VrpOrder[],
    depots: VrpDepot[],
    routes: VrpRoute[],
    options: Record<string, unknown> = {},
    token?: string,
  ): Promise<VrpSolveResult> {
    const resolvedToken = token ?? (await this.auth.getToken());
    const baseUrl = this.config.get<string>('arcgis.vrpUrl')!;

    const body = this.buildVrpPayload(orders, depots, routes, resolvedToken);

    this.logger.log(
      `Submitting VRP job: ${orders.length} orders, ${routes.length} routes`,
    );

    const { data } = await axios.post<{
      jobId?: string;
      error?: { message: string };
    }>(`${baseUrl}/submitJob`, body, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Referer: 'https://logistics.arcgis.com',
      },
    });

    if (!data.jobId) {
      throw new Error(`VRP job submission failed: ${JSON.stringify(data)}`);
    }

    this.logger.log(`VRP job submitted — jobId: ${data.jobId}`);
    return this.pollJob(baseUrl, data.jobId, resolvedToken);
  }

  // ─── Private helpers ───────────────────────────────────────────────────────

  /**
   * Convert any time representation to epoch milliseconds.
   * Handles: epoch ms number, epoch ms string, ISO 8601 string.
   */
  private toEpochMs(value: string | number | null | undefined): number | null {
    if (value == null || value === '') return null;
    if (typeof value === 'number') return value;
    const str = String(value).trim();
    // Pure numeric → treat as epoch ms
    if (/^\d{10,13}$/.test(str)) return parseInt(str, 10);
    // ISO 8601 or any parseable date string
    const parsed = Date.parse(str);
    return isNaN(parsed) ? null : parsed;
  }

  /**
   * Build the URLSearchParams payload for the VRP submitJob endpoint.
   *
   * Key corrections vs naive implementation:
   * - Time windows MUST be epoch milliseconds (not ISO strings)
   * - Input routes FeatureSet has NO geometry / geometryType
   * - Orders/depots carry geometry; routes do NOT
   * - Invalid GP params (uturn_at_junctions, return_to_depot) are omitted
   */
  private buildVrpPayload(
    orders: VrpOrder[],
    depots: VrpDepot[],
    routes: VrpRoute[],
    token: string,
  ): URLSearchParams {
    // Use the earliest route EarliestStartTime as default_date.
    // Passing the actual dispatch time (instead of midnight) allows ArcGIS to apply
    // historical/predictive traffic patterns for that specific time of day.
    // If the solve is submitted within 1 hour of dispatch, live traffic speeds are used.
    const routeDepartureTimes = routes
      .map((r) => this.toEpochMs(r.EarliestStartTime))
      .filter((t): t is number => t !== null);
    const orderWindowTimes = orders
      .map((o) => this.toEpochMs(o.TimeWindowStart1))
      .filter((t): t is number => t !== null);
    const defaultDateMs =
      routeDepartureTimes.length > 0
        ? Math.min(...routeDepartureTimes)
        : orderWindowTimes.length > 0
          ? Math.min(...orderWindowTimes)
          : Date.now();

    // ── Orders FeatureSet ─────────────────────────────────────────────────
    const ordersFS = {
      features: orders.map((o) => {
        const attrs: Record<string, unknown> = {
          Name: o.Name,
          ServiceTime: o.ServiceTime ?? 10,
          MaxViolationTime1: o.MaxViolationTime1 ?? 0,
          DeliveryQuantities: o.DeliveryQuantities ?? '1',
          Priority: o.Priority ?? 1,
        };

        const twStart = this.toEpochMs(o.TimeWindowStart1);
        const twEnd = this.toEpochMs(o.TimeWindowEnd1);
        if (twStart != null) attrs['TimeWindowStart1'] = twStart;
        if (twEnd != null) attrs['TimeWindowEnd1'] = twEnd;

        return {
          geometry: { x: o.longitude ?? 0, y: o.latitude ?? 0 },
          attributes: attrs,
        };
      }),
    };

    // ── Depots FeatureSet ─────────────────────────────────────────────────
    const depotsFS = {
      features: depots.map((d) => {
        const attrs: Record<string, unknown> = { Name: d.Name };

        const twStart = this.toEpochMs(d.TimeWindowStart1);
        const twEnd = this.toEpochMs(d.TimeWindowEnd1);
        if (twStart != null) attrs['TimeWindowStart1'] = twStart;
        if (twEnd != null) attrs['TimeWindowEnd1'] = twEnd;

        return {
          geometry: { x: d.longitude, y: d.latitude },
          attributes: attrs,
        };
      }),
    };

    // ── Routes FeatureSet (NO geometry — input routes are attribute-only) ─
    const routesFS = {
      features: routes.map((r) => {
        const attrs: Record<string, unknown> = {
          Name: r.Name,
          StartDepotName: r.StartDepotName,
          EndDepotName: r.EndDepotName,
        };

        if (r.StartDepotServiceTime != null)
          attrs['StartDepotServiceTime'] = r.StartDepotServiceTime;
        if (r.EndDepotServiceTime != null)
          attrs['EndDepotServiceTime'] = r.EndDepotServiceTime;
        if (r.Capacities != null) attrs['Capacities'] = r.Capacities;
        if (r.MaxOrderCount != null) attrs['MaxOrderCount'] = r.MaxOrderCount;
        if (r.MaxTotalTime != null) attrs['MaxTotalTime'] = r.MaxTotalTime;
        if (r.MaxTotalDistance != null)
          attrs['MaxTotalDistance'] = r.MaxTotalDistance;
        if (r.CostPerUnitTime != null)
          attrs['CostPerUnitTime'] = r.CostPerUnitTime;
        if (r.CostPerUnitDistance != null)
          attrs['CostPerUnitDistance'] = r.CostPerUnitDistance;

        const earliest = this.toEpochMs(r.EarliestStartTime);
        const latest = this.toEpochMs(r.LatestStartTime);
        if (earliest != null) {
          attrs['EarliestStartTime'] = earliest;
          // LatestStartTime MUST have a date when EarliestStartTime has one.
          // If not provided, default to EarliestStartTime + 8 hours.
          attrs['LatestStartTime'] = latest ?? earliest + 8 * 3_600_000;
        } else if (latest != null) {
          attrs['LatestStartTime'] = latest;
        }

        return { attributes: attrs };
      }),
    };

    return new URLSearchParams({
      orders: JSON.stringify(ordersFS),
      depots: JSON.stringify(depotsFS),
      routes: JSON.stringify(routesFS),
      travel_mode: 'Driving Time',
      time_units: 'Minutes',
      distance_units: 'Kilometers',
      populate_route_lines: 'true',
      populate_directions: 'true',
      default_date: String(defaultDateMs),
      time_zone_usage_for_time_fields: 'UTC',
      f: 'json',
      token,
    });
  }

  /** Poll job until success / failure, then fetch and return full results. */
  private async pollJob(
    baseUrl: string,
    jobId: string,
    token: string,
  ): Promise<VrpSolveResult> {
    for (let attempt = 0; attempt < this.MAX_POLL_ATTEMPTS; attempt++) {
      await new Promise((r) => setTimeout(r, this.POLL_INTERVAL_MS));

      const { data } = await axios.get<{
        jobStatus: string;
        messages?: Array<{ type: string; description: string }>;
      }>(`${baseUrl}/jobs/${jobId}`, {
        params: { f: 'json', token },
        headers: { Referer: 'https://logistics.arcgis.com' },
      });

      this.logger.debug(`VRP job ${jobId} — status: ${data.jobStatus}`);

      if (data.jobStatus === 'esriJobSucceeded') {
        const [routesRes, stopsRes, unassignedRes] = await Promise.all([
          axios.get<{ value: ArcGISFeatureSet }>(
            `${baseUrl}/jobs/${jobId}/results/out_routes`,
            {
              params: { f: 'json', token },
              headers: { Referer: 'https://logistics.arcgis.com' },
            },
          ),
          axios.get<{ value: ArcGISFeatureSet }>(
            `${baseUrl}/jobs/${jobId}/results/out_stops`,
            {
              params: { f: 'json', token },
              headers: { Referer: 'https://logistics.arcgis.com' },
            },
          ),
          axios.get<{ value: ArcGISFeatureSet }>(
            `${baseUrl}/jobs/${jobId}/results/out_unassigned_stops`,
            {
              params: { f: 'json', token },
              headers: { Referer: 'https://logistics.arcgis.com' },
            },
          ),
        ]);

        return this.parseResult(
          routesRes.data.value,
          stopsRes.data.value,
          unassignedRes.data.value,
          data.messages ?? [],
          jobId,
        );
      }

      if (
        data.jobStatus === 'esriJobFailed' ||
        data.jobStatus === 'esriJobCancelled'
      ) {
        const msgs =
          data.messages?.map((m) => m.description).join('; ') ?? 'unknown';
        throw new Error(`VRP job ${jobId} failed: ${msgs}`);
      }
    }

    throw new Error(`VRP job ${jobId} timed out`);
  }

  /** Parse fetched job result FeatureSets into a clean VrpSolveResult. */
  private parseResult(
    routesFS: ArcGISFeatureSet,
    stopsFS: ArcGISFeatureSet,
    unassignedFS: ArcGISFeatureSet,
    rawMessages: Array<{ type: string; description: string }>,
    jobId: string,
  ): VrpSolveResult {
    // Group stops by route name
    const stopsByRoute: Record<string, VrpResultStop[]> = {};
    for (const f of stopsFS.features ?? []) {
      const a = f.attributes;
      const routeName = String(a['RouteName'] ?? '');
      if (!stopsByRoute[routeName]) stopsByRoute[routeName] = [];
      stopsByRoute[routeName].push({
        orderName: String(a['Name'] ?? ''),
        sequence: Number(a['Sequence'] ?? 0),
        arriveTime: a['ArriveTime']
          ? new Date(Number(a['ArriveTime'])).toISOString()
          : '',
        departTime: a['DepartTime']
          ? new Date(Number(a['DepartTime'])).toISOString()
          : '',
        waitTime: Number(a['WaitTime'] ?? 0),
        violationTime: Number(a['ViolationTime'] ?? 0),
      });
    }

    const resultRoutes: VrpResultRoute[] = (routesFS.features ?? []).map(
      (f) => {
        const a = f.attributes;
        const name = String(a['Name'] ?? '');
        const stops = (stopsByRoute[name] ?? []).sort(
          (x, y) => x.sequence - y.sequence,
        );
        const geom = f.geometry as { paths?: number[][][] } | undefined;
        return {
          routeName: name,
          totalTime: Number(a['TotalTime'] ?? 0),
          totalTravelTime: Number(a['TotalTravelTime'] ?? 0),
          totalDistance: Number(a['TotalDistance'] ?? 0),
          totalOrders: Number(a['OrderCount'] ?? 0),
          startTime: a['StartTime']
            ? new Date(Number(a['StartTime'])).toISOString()
            : '',
          endTime: a['EndTime']
            ? new Date(Number(a['EndTime'])).toISOString()
            : '',
          stops,
          routeGeometry: geom?.paths ? { paths: geom.paths } : null,
        };
      },
    );

    const unassigned = (unassignedFS.features ?? []).map((f) =>
      String(f.attributes['Name'] ?? ''),
    );

    const messages = rawMessages.map((m) => `[${m.type}] ${m.description}`);

    this.logger.log(
      `VRP result — ${resultRoutes.length} routes, ${unassigned.length} unassigned orders`,
    );

    return {
      jobId,
      status: 'esriJobSucceeded',
      routes: resultRoutes,
      unassignedOrders: unassigned,
      messages,
    };
  }
}
