"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = RouteResults;
const types_1 = require("../types");
const RouteResults_module_css_1 = __importDefault(require("./RouteResults.module.css"));
function fmt(isoString) {
    if (!isoString)
        return '—';
    return new Date(isoString).toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
    });
}
function RouteResults({ result }) {
    return (<div className={RouteResults_module_css_1.default.container}>
      
      <div className={RouteResults_module_css_1.default.summary}>
        <div className={RouteResults_module_css_1.default.stat}>
          <span className={RouteResults_module_css_1.default.statValue}>{result.routes.length}</span>
          <span className={RouteResults_module_css_1.default.statLabel}>Routes</span>
        </div>
        <div className={RouteResults_module_css_1.default.stat}>
          <span className={RouteResults_module_css_1.default.statValue}>
            {result.routes.reduce((s, r) => s + r.totalOrders, 0)}
          </span>
          <span className={RouteResults_module_css_1.default.statLabel}>Assigned</span>
        </div>
        <div className={RouteResults_module_css_1.default.stat}>
          <span className={RouteResults_module_css_1.default.statValue} style={{
            color: result.unassignedOrders.length ? '#fc8181' : '#68d391',
        }}>
            {result.unassignedOrders.length}
          </span>
          <span className={RouteResults_module_css_1.default.statLabel}>Unassigned</span>
        </div>
      </div>

      
      {result.unassignedOrders.length > 0 && (<div className={RouteResults_module_css_1.default.unassigned}>
          <p className={RouteResults_module_css_1.default.unassignedTitle}>Unassigned Orders</p>
          {result.unassignedOrders.map((name) => (<span key={name} className={RouteResults_module_css_1.default.unassignedBadge}>
              {name}
            </span>))}
        </div>)}

      
      {result.routes.map((route, idx) => {
            const color = types_1.ROUTE_COLORS[idx % types_1.ROUTE_COLORS.length];
            return (<div key={route.routeName} className={RouteResults_module_css_1.default.routeCard}>
            <div className={RouteResults_module_css_1.default.routeHeader}>
              <span className={RouteResults_module_css_1.default.routeDot} style={{ background: color }}/>
              <span className={RouteResults_module_css_1.default.routeName}>{route.routeName}</span>
              <span className={RouteResults_module_css_1.default.routeMeta}>
                {route.totalOrders} stops ·{' '}
                {(route.totalDistance / 1000).toFixed(1)} km
              </span>
            </div>

            <div className={RouteResults_module_css_1.default.routeStats}>
              <div>
                <span className={RouteResults_module_css_1.default.metaLabel}>Depart</span>
                <span className={RouteResults_module_css_1.default.metaVal}>{fmt(route.startTime)}</span>
              </div>
              <div>
                <span className={RouteResults_module_css_1.default.metaLabel}>Return</span>
                <span className={RouteResults_module_css_1.default.metaVal}>{fmt(route.endTime)}</span>
              </div>
              <div>
                <span className={RouteResults_module_css_1.default.metaLabel}>Total</span>
                <span className={RouteResults_module_css_1.default.metaVal}>
                  {route.totalTime.toFixed(0)} min
                </span>
              </div>
            </div>

            <ol className={RouteResults_module_css_1.default.stopList}>
              {route.stops.map((stop) => (<li key={stop.orderName} className={RouteResults_module_css_1.default.stop}>
                  <span className={RouteResults_module_css_1.default.stopSeq} style={{ background: color }}>
                    {stop.sequence}
                  </span>
                  <div className={RouteResults_module_css_1.default.stopInfo}>
                    <span className={RouteResults_module_css_1.default.stopName}>{stop.orderName}</span>
                    <span className={RouteResults_module_css_1.default.stopTime}>
                      {fmt(stop.arriveTime)} IST
                      {stop.violationTime > 0 && (<span className={RouteResults_module_css_1.default.violation}>
                          +{stop.violationTime.toFixed(0)}m late
                        </span>)}
                    </span>
                  </div>
                </li>))}
            </ol>
          </div>);
        })}

      
      {result.messages.length > 0 && (<details className={RouteResults_module_css_1.default.messages}>
          <summary>Solver Messages ({result.messages.length})</summary>
          {result.messages.map((m, i) => (<p key={i} className={RouteResults_module_css_1.default.message}>
              {m}
            </p>))}
        </details>)}
    </div>);
}
//# sourceMappingURL=RouteResults.js.map