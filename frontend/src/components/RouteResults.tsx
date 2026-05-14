import type { VrpSolveResult } from '../types';
import { ROUTE_COLORS } from '../types';
import styles from './RouteResults.module.css';

interface Props {
  result: VrpSolveResult;
}

function fmt(isoString: string) {
  if (!isoString) return '—';
  return new Date(isoString).toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function RouteResults({ result }: Props) {
  return (
    <div className={styles.container}>
      {/* Summary bar */}
      <div className={styles.summary}>
        <div className={styles.stat}>
          <span className={styles.statValue}>{result.routes.length}</span>
          <span className={styles.statLabel}>Routes</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>
            {result.routes.reduce((s, r) => s + r.totalOrders, 0)}
          </span>
          <span className={styles.statLabel}>Assigned</span>
        </div>
        <div className={styles.stat}>
          <span
            className={styles.statValue}
            style={{
              color: result.unassignedOrders.length ? '#fc8181' : '#68d391',
            }}
          >
            {result.unassignedOrders.length}
          </span>
          <span className={styles.statLabel}>Unassigned</span>
        </div>
      </div>

      {/* Unassigned orders */}
      {result.unassignedOrders.length > 0 && (
        <div className={styles.unassigned}>
          <p className={styles.unassignedTitle}>Unassigned Orders</p>
          {result.unassignedOrders.map((name) => (
            <span key={name} className={styles.unassignedBadge}>
              {name}
            </span>
          ))}
        </div>
      )}

      {/* Route cards */}
      {result.routes.map((route, idx) => {
        const color = ROUTE_COLORS[idx % ROUTE_COLORS.length];
        return (
          <div key={route.routeName} className={styles.routeCard}>
            <div className={styles.routeHeader}>
              <span className={styles.routeDot} style={{ background: color }} />
              <span className={styles.routeName}>{route.routeName}</span>
              <span className={styles.routeMeta}>
                {route.totalOrders} stops ·{' '}
                {(route.totalDistance / 1000).toFixed(1)} km
              </span>
            </div>

            <div className={styles.routeStats}>
              <div>
                <span className={styles.metaLabel}>Depart</span>
                <span className={styles.metaVal}>{fmt(route.startTime)}</span>
              </div>
              <div>
                <span className={styles.metaLabel}>Return</span>
                <span className={styles.metaVal}>{fmt(route.endTime)}</span>
              </div>
              <div>
                <span className={styles.metaLabel}>Total</span>
                <span className={styles.metaVal}>
                  {route.totalTime.toFixed(0)} min
                </span>
              </div>
            </div>

            <ol className={styles.stopList}>
              {route.stops.map((stop) => (
                <li key={stop.orderName} className={styles.stop}>
                  <span
                    className={styles.stopSeq}
                    style={{ background: color }}
                  >
                    {stop.sequence}
                  </span>
                  <div className={styles.stopInfo}>
                    <span className={styles.stopName}>{stop.orderName}</span>
                    <span className={styles.stopTime}>
                      {fmt(stop.arriveTime)} IST
                      {stop.violationTime > 0 && (
                        <span className={styles.violation}>
                          +{stop.violationTime.toFixed(0)}m late
                        </span>
                      )}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        );
      })}

      {/* VRP messages */}
      {result.messages.length > 0 && (
        <details className={styles.messages}>
          <summary>Solver Messages ({result.messages.length})</summary>
          {result.messages.map((m, i) => (
            <p key={i} className={styles.message}>
              {m}
            </p>
          ))}
        </details>
      )}
    </div>
  );
}
