import {
  Controller,
  Post,
  Body,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { RoutingService } from './routing.service';
import { SolveVrpDto } from './dto/vrp.dto';

@ApiTags('VRP')
@Controller({ path: 'vrp', version: '1' })
export class VrpController {
  constructor(private readonly svc: RoutingService) {}

  @Post('solve')
  @ApiBearerAuth('arcgis-token')
  @ApiOperation({
    summary: 'Solve a Vehicle Routing Problem',
    description:
      'Submit orders, depots and vehicles to the ArcGIS VRP solver and receive optimized routes.\n\n' +
      '**Requires:** paste the token from `POST /v1/auth/token` into the Authorize button above.\n\n' +
      '**ArcGIS endpoint:** `POST logistics.arcgis.com/.../SolveVehicleRoutingProblem/submitJob`\n\n' +
      '**Business rules applied automatically:**\n' +
      '- `TimeWindowStart1` = `boardingTime − 6 h` (earliest pickup)\n' +
      '- `TimeWindowEnd1` = `boardingTime − 5 h` (1-hour pickup window)\n' +
      '- Orders sorted by boarding time — earliest boarding = Priority 1',
  })
  @ApiBody({
    type: SolveVrpDto,
    examples: {
      delhi_ncr_10_customers: {
        summary: 'Delhi NCR — 10 customers, 2 depots, 3 vans',
        value: {
          orders: [
            {
              Name: 'Cust_001',
              longitude: 77.0941,
              latitude: 28.4916,
              boardingTime: '2026-05-15T06:00:00Z', // 11:30 IST
              DeliveryQuantities: '1',
              ServiceTime: 10,
              MaxViolationTime1: 30,
            },
            {
              Name: 'Cust_002',
              longitude: 77.3267,
              latitude: 28.5706,
              boardingTime: '2026-05-15T06:10:00Z', // 11:40 IST
              DeliveryQuantities: '2',
              ServiceTime: 10,
              MaxViolationTime1: 30,
            },
            {
              Name: 'Cust_003',
              longitude: 77.1527,
              latitude: 28.5204,
              boardingTime: '2026-05-15T06:20:00Z', // 11:50 IST
              DeliveryQuantities: '2',
              ServiceTime: 10,
              MaxViolationTime1: 30,
            },
            {
              Name: 'Cust_004',
              longitude: 77.059,
              latitude: 28.5921,
              boardingTime: '2026-05-15T06:30:00Z', // 12:00 IST
              DeliveryQuantities: '1',
              ServiceTime: 10,
              MaxViolationTime1: 30,
            },
            {
              Name: 'Cust_005',
              longitude: 77.209,
              latitude: 28.6448,
              boardingTime: '2026-05-15T06:40:00Z', // 12:10 IST
              DeliveryQuantities: '2',
              ServiceTime: 10,
              MaxViolationTime1: 30,
            },
            {
              Name: 'Cust_006',
              longitude: 77.312,
              latitude: 28.635,
              boardingTime: '2026-05-15T06:50:00Z', // 12:20 IST
              DeliveryQuantities: '1',
              ServiceTime: 10,
              MaxViolationTime1: 30,
            },
            {
              Name: 'Cust_007',
              longitude: 77.28,
              latitude: 28.495,
              boardingTime: '2026-05-15T07:00:00Z', // 12:30 IST
              DeliveryQuantities: '3',
              ServiceTime: 10,
              MaxViolationTime1: 30,
            },
            {
              Name: 'Cust_008',
              longitude: 77.4538,
              latitude: 28.6626,
              boardingTime: '2026-05-15T07:10:00Z', // 12:40 IST
              DeliveryQuantities: '2',
              ServiceTime: 10,
              MaxViolationTime1: 30,
            },
            {
              Name: 'Cust_009',
              longitude: 77.178,
              latitude: 28.689,
              boardingTime: '2026-05-15T07:20:00Z', // 12:50 IST
              DeliveryQuantities: '1',
              ServiceTime: 10,
              MaxViolationTime1: 30,
            },
            {
              Name: 'Cust_010',
              longitude: 77.035,
              latitude: 28.63,
              boardingTime: '2026-05-15T07:30:00Z', // 13:00 IST
              DeliveryQuantities: '2',
              ServiceTime: 10,
              MaxViolationTime1: 30,
            },
          ],
          depots: [
            {
              Name: 'Dropty_Warehouse',
              longitude: 77.374,
              latitude: 28.62,
              TimeWindowStart1: '2026-05-14T23:30:00Z', // 05:00 IST
              TimeWindowEnd1: '2026-05-15T12:00:00Z', // 17:30 IST
            },
            {
              Name: 'IGI_Airport_T3',
              longitude: 77.0888,
              latitude: 28.5562,
              TimeWindowStart1: '2026-05-14T23:30:00Z', // 05:00 IST
              TimeWindowEnd1: '2026-05-15T12:00:00Z', // 17:30 IST
            },
          ],
          routes: [
            {
              Name: 'Van_01',
              StartDepotName: 'Dropty_Warehouse',
              EndDepotName: 'IGI_Airport_T3',
              StartDepotServiceTime: 10,
              EndDepotServiceTime: 15,
              EarliestStartTime: '2026-05-14T23:30:00Z', // 05:00 IST
              LatestStartTime: '2026-05-15T00:30:00Z', // 06:00 IST
              MaxOrderCount: 4,
              Capacities: '150',
              MaxTotalTime: 300,
              MaxTotalDistance: 200,
            },
            {
              Name: 'Van_02',
              StartDepotName: 'Dropty_Warehouse',
              EndDepotName: 'IGI_Airport_T3',
              StartDepotServiceTime: 10,
              EndDepotServiceTime: 15,
              EarliestStartTime: '2026-05-15T00:00:00Z', // 05:30 IST
              LatestStartTime: '2026-05-15T01:00:00Z', // 06:30 IST
              MaxOrderCount: 4,
              Capacities: '150',
              MaxTotalTime: 300,
              MaxTotalDistance: 200,
            },
            {
              Name: 'Van_03',
              StartDepotName: 'Dropty_Warehouse',
              EndDepotName: 'IGI_Airport_T3',
              StartDepotServiceTime: 10,
              EndDepotServiceTime: 15,
              EarliestStartTime: '2026-05-15T00:30:00Z', // 06:00 IST
              LatestStartTime: '2026-05-15T01:30:00Z', // 07:00 IST
              MaxOrderCount: 4,
              Capacities: '150',
              MaxTotalTime: 300,
              MaxTotalDistance: 200,
            },
          ],
          async: false,
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description:
      'Optimized routes, stop sequences, unassigned orders and violations',
  })
  @ApiResponse({ status: 401, description: 'Missing or invalid ArcGIS token' })
  solveVrp(@Req() req: Request, @Body() dto: SolveVrpDto) {
    const authHeader = req.headers['authorization'] ?? '';
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();
    if (!token) {
      throw new UnauthorizedException(
        'Provide the ArcGIS token in the Authorization header: Bearer <token>',
      );
    }
    return this.svc.solveVrp(dto, token);
  }
}
