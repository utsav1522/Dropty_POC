import { Injectable } from '@nestjs/common';
import { ArcgisVrpService } from '../arcgis/arcgis-vrp.service';
import { SolveVrpDto } from './dto/vrp.dto';

@Injectable()
export class RoutingService {
  constructor(private readonly vrpSvc: ArcgisVrpService) {}

  async solveVrp(dto: SolveVrpDto, token: string) {
    const { depots, routes, async: useAsync } = dto;

    // Sort orders by boarding time ascending (earliest boarding = highest priority)
    const sorted = [...dto.orders].sort((a, b) => {
      if (!a.boardingTime && !b.boardingTime) return 0;
      if (!a.boardingTime) return 1;
      if (!b.boardingTime) return -1;
      return (
        new Date(a.boardingTime).getTime() - new Date(b.boardingTime).getTime()
      );
    });

    // Auto-compute time windows from boardingTime and assign priority by boarding order
    const orders = sorted.map((order, idx) => {
      const priority = order.Priority ?? idx + 1;
      if (order.boardingTime) {
        const boarding = new Date(order.boardingTime).getTime();
        return {
          ...order,
          Priority: priority,
          // Pickup start = boarding − 6 h  (only set if not explicitly provided)
          TimeWindowStart1:
            order.TimeWindowStart1 ??
            new Date(boarding - 6 * 3_600_000).toISOString(),
          // Pickup end   = boarding − 5 h  (1-hour window)
          TimeWindowEnd1:
            order.TimeWindowEnd1 ??
            new Date(boarding - 5 * 3_600_000).toISOString(),
        };
      }
      return { ...order, Priority: priority };
    });

    if (useAsync) {
      return this.vrpSvc.submitVrpJob(orders, depots, routes, {}, token);
    }
    return this.vrpSvc.solveVrp(orders, depots, routes, {}, token);
  }
}
