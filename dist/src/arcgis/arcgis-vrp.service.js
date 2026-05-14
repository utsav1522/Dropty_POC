"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var ArcgisVrpService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArcgisVrpService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = __importDefault(require("axios"));
const arcgis_auth_service_1 = require("./arcgis-auth.service");
let ArcgisVrpService = ArcgisVrpService_1 = class ArcgisVrpService {
    auth;
    config;
    logger = new common_1.Logger(ArcgisVrpService_1.name);
    POLL_INTERVAL_MS = 4000;
    MAX_POLL_ATTEMPTS = 60;
    constructor(auth, config) {
        this.auth = auth;
        this.config = config;
    }
    async solveVrp(orders, depots, routes, options = {}, token) {
        return this.submitVrpJob(orders, depots, routes, options, token);
    }
    async submitVrpJob(orders, depots, routes, options = {}, token) {
        const resolvedToken = token ?? (await this.auth.getToken());
        const baseUrl = this.config.get('arcgis.vrpUrl');
        const body = this.buildVrpPayload(orders, depots, routes, resolvedToken);
        this.logger.log(`Submitting VRP job: ${orders.length} orders, ${routes.length} routes`);
        const { data } = await axios_1.default.post(`${baseUrl}/submitJob`, body, {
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
    toEpochMs(value) {
        if (value == null || value === '')
            return null;
        if (typeof value === 'number')
            return value;
        const str = String(value).trim();
        if (/^\d{10,13}$/.test(str))
            return parseInt(str, 10);
        const parsed = Date.parse(str);
        return isNaN(parsed) ? null : parsed;
    }
    buildVrpPayload(orders, depots, routes, token) {
        const orderWindowTimes = orders
            .map((o) => this.toEpochMs(o.TimeWindowStart1))
            .filter((t) => t !== null);
        const operationDay = new Date(orderWindowTimes.length > 0 ? Math.min(...orderWindowTimes) : Date.now());
        operationDay.setUTCHours(0, 0, 0, 0);
        const ordersFS = {
            features: orders.map((o) => {
                const attrs = {
                    Name: o.Name,
                    ServiceTime: o.ServiceTime ?? 10,
                    MaxViolationTime1: o.MaxViolationTime1 ?? 0,
                    DeliveryQuantities: o.DeliveryQuantities ?? '1',
                    Priority: o.Priority ?? 1,
                };
                const twStart = this.toEpochMs(o.TimeWindowStart1);
                const twEnd = this.toEpochMs(o.TimeWindowEnd1);
                if (twStart != null)
                    attrs['TimeWindowStart1'] = twStart;
                if (twEnd != null)
                    attrs['TimeWindowEnd1'] = twEnd;
                return {
                    geometry: { x: o.longitude ?? 0, y: o.latitude ?? 0 },
                    attributes: attrs,
                };
            }),
        };
        const depotsFS = {
            features: depots.map((d) => {
                const attrs = { Name: d.Name };
                const twStart = this.toEpochMs(d.TimeWindowStart1);
                const twEnd = this.toEpochMs(d.TimeWindowEnd1);
                if (twStart != null)
                    attrs['TimeWindowStart1'] = twStart;
                if (twEnd != null)
                    attrs['TimeWindowEnd1'] = twEnd;
                return {
                    geometry: { x: d.longitude, y: d.latitude },
                    attributes: attrs,
                };
            }),
        };
        const routesFS = {
            features: routes.map((r) => {
                const attrs = {
                    Name: r.Name,
                    StartDepotName: r.StartDepotName,
                    EndDepotName: r.EndDepotName,
                };
                if (r.StartDepotServiceTime != null)
                    attrs['StartDepotServiceTime'] = r.StartDepotServiceTime;
                if (r.EndDepotServiceTime != null)
                    attrs['EndDepotServiceTime'] = r.EndDepotServiceTime;
                if (r.Capacities != null)
                    attrs['Capacities'] = r.Capacities;
                if (r.MaxOrderCount != null)
                    attrs['MaxOrderCount'] = r.MaxOrderCount;
                if (r.MaxTotalTime != null)
                    attrs['MaxTotalTime'] = r.MaxTotalTime;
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
                    attrs['LatestStartTime'] = latest ?? earliest + 8 * 3_600_000;
                }
                else if (latest != null) {
                    attrs['LatestStartTime'] = latest;
                }
                return { attributes: attrs };
            }),
        };
        return new URLSearchParams({
            orders: JSON.stringify(ordersFS),
            depots: JSON.stringify(depotsFS),
            routes: JSON.stringify(routesFS),
            time_units: 'Minutes',
            distance_units: 'Kilometers',
            populate_route_lines: 'true',
            populate_directions: 'true',
            default_date: String(operationDay.getTime()),
            time_zone_usage_for_time_fields: 'UTC',
            f: 'json',
            token,
        });
    }
    async pollJob(baseUrl, jobId, token) {
        for (let attempt = 0; attempt < this.MAX_POLL_ATTEMPTS; attempt++) {
            await new Promise((r) => setTimeout(r, this.POLL_INTERVAL_MS));
            const { data } = await axios_1.default.get(`${baseUrl}/jobs/${jobId}`, {
                params: { f: 'json', token },
                headers: { Referer: 'https://logistics.arcgis.com' },
            });
            this.logger.debug(`VRP job ${jobId} — status: ${data.jobStatus}`);
            if (data.jobStatus === 'esriJobSucceeded') {
                const [routesRes, stopsRes, unassignedRes] = await Promise.all([
                    axios_1.default.get(`${baseUrl}/jobs/${jobId}/results/out_routes`, {
                        params: { f: 'json', token },
                        headers: { Referer: 'https://logistics.arcgis.com' },
                    }),
                    axios_1.default.get(`${baseUrl}/jobs/${jobId}/results/out_stops`, {
                        params: { f: 'json', token },
                        headers: { Referer: 'https://logistics.arcgis.com' },
                    }),
                    axios_1.default.get(`${baseUrl}/jobs/${jobId}/results/out_unassigned_stops`, {
                        params: { f: 'json', token },
                        headers: { Referer: 'https://logistics.arcgis.com' },
                    }),
                ]);
                return this.parseResult(routesRes.data.value, stopsRes.data.value, unassignedRes.data.value, data.messages ?? [], jobId);
            }
            if (data.jobStatus === 'esriJobFailed' ||
                data.jobStatus === 'esriJobCancelled') {
                const msgs = data.messages?.map((m) => m.description).join('; ') ?? 'unknown';
                throw new Error(`VRP job ${jobId} failed: ${msgs}`);
            }
        }
        throw new Error(`VRP job ${jobId} timed out`);
    }
    parseResult(routesFS, stopsFS, unassignedFS, rawMessages, jobId) {
        const stopsByRoute = {};
        for (const f of stopsFS.features ?? []) {
            const a = f.attributes;
            const routeName = String(a['RouteName'] ?? '');
            if (!stopsByRoute[routeName])
                stopsByRoute[routeName] = [];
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
        const resultRoutes = (routesFS.features ?? []).map((f) => {
            const a = f.attributes;
            const name = String(a['Name'] ?? '');
            const stops = (stopsByRoute[name] ?? []).sort((x, y) => x.sequence - y.sequence);
            const geom = f.geometry;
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
        });
        const unassigned = (unassignedFS.features ?? []).map((f) => String(f.attributes['Name'] ?? ''));
        const messages = rawMessages.map((m) => `[${m.type}] ${m.description}`);
        this.logger.log(`VRP result — ${resultRoutes.length} routes, ${unassigned.length} unassigned orders`);
        return {
            jobId,
            status: 'esriJobSucceeded',
            routes: resultRoutes,
            unassignedOrders: unassigned,
            messages,
        };
    }
};
exports.ArcgisVrpService = ArcgisVrpService;
exports.ArcgisVrpService = ArcgisVrpService = ArcgisVrpService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [arcgis_auth_service_1.ArcgisAuthService,
        config_1.ConfigService])
], ArcgisVrpService);
//# sourceMappingURL=arcgis-vrp.service.js.map