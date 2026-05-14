import {
  IsString,
  IsNotEmpty,
  IsArray,
  IsOptional,
  IsNumber,
  IsInt,
  Min,
  IsBoolean,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

// ─── VRP Order ───────────────────────────────────────────────────────────────

export class VrpOrderDto {
  @ApiProperty({
    example: 'ORDER-001',
    description: 'Unique order name (e.g. passenger ID)',
  })
  @IsString()
  @IsNotEmpty()
  Name: string;

  @ApiProperty({ example: 77.5946, description: 'Pickup longitude' })
  @IsNumber()
  longitude: number;

  @ApiProperty({ example: 12.9716, description: 'Pickup latitude' })
  @IsNumber()
  latitude: number;

  @ApiPropertyOptional({
    example: 10,
    description: 'Service time at stop in minutes',
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  ServiceTime?: number;

  @ApiPropertyOptional({
    example: '2026-05-15T08:00:00Z',
    description: 'Earliest pickup time (pickup_start = boarding − 6h)',
  })
  @IsOptional()
  @IsString()
  TimeWindowStart1?: string;

  @ApiPropertyOptional({
    example: '2026-05-15T12:00:00Z',
    description: 'Latest pickup time (computed to ensure airport deadline)',
  })
  @IsOptional()
  @IsString()
  TimeWindowEnd1?: string;

  @ApiPropertyOptional({
    example: 0,
    description:
      'Max allowable time window violation in minutes (0 = hard constraint)',
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  MaxViolationTime1?: number;

  @ApiPropertyOptional({
    example: '2',
    description: 'Number of bags (delivery quantity)',
  })
  @IsOptional()
  @IsString()
  DeliveryQuantities?: string;

  @ApiPropertyOptional({
    example: 1,
    description:
      'Priority: 1 = highest (earliest boarding). Auto-assigned when boardingTime is provided.',
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  Priority?: number;

  @ApiPropertyOptional({
    example: '2026-05-15T08:45:00Z',
    description:
      'Passenger boarding time (ISO 8601 UTC). ' +
      'Pickup window is auto-computed: TimeWindowStart1 = boarding − 6h, TimeWindowEnd1 = boarding − 5h. ' +
      'Priority is auto-assigned by earliest boarding time. Overrides TimeWindowStart1/End1 if both provided.',
  })
  @IsOptional()
  @IsString()
  boardingTime?: string;
}

// ─── VRP Depot ───────────────────────────────────────────────────────────────

export class VrpDepotDto {
  @ApiProperty({
    example: 'DEPOT-BLR',
    description: 'Depot name (referenced by routes)',
  })
  @IsString()
  @IsNotEmpty()
  Name: string;

  @ApiProperty({ example: 77.5946 })
  @IsNumber()
  longitude: number;

  @ApiProperty({ example: 12.9716 })
  @IsNumber()
  latitude: number;

  @ApiPropertyOptional({
    example: '2026-05-15T06:00:00Z',
    description: 'Depot open time',
  })
  @IsOptional()
  @IsString()
  TimeWindowStart1?: string;

  @ApiPropertyOptional({
    example: '2026-05-15T22:00:00Z',
    description: 'Depot close time',
  })
  @IsOptional()
  @IsString()
  TimeWindowEnd1?: string;
}

// ─── VRP Route (Vehicle) ─────────────────────────────────────────────────────

export class VrpRouteDto {
  @ApiProperty({
    example: 'VEHICLE-VAN-001',
    description: 'Route/vehicle name',
  })
  @IsString()
  @IsNotEmpty()
  Name: string;

  @ApiProperty({
    example: 'DEPOT-BLR',
    description: 'Start depot name (must match a depot Name)',
  })
  @IsString()
  @IsNotEmpty()
  StartDepotName: string;

  @ApiProperty({ example: 'DEPOT-BLR', description: 'End depot name' })
  @IsString()
  @IsNotEmpty()
  EndDepotName: string;

  @ApiPropertyOptional({
    example: 10,
    description: 'Service time at start depot in minutes',
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  StartDepotServiceTime?: number;

  @ApiPropertyOptional({
    example: 15,
    description: 'Service time at end depot in minutes',
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  EndDepotServiceTime?: number;

  @ApiPropertyOptional({
    example: '2026-05-15T06:00:00Z',
    description: 'Earliest route start time',
  })
  @IsOptional()
  @IsString()
  EarliestStartTime?: string;

  @ApiPropertyOptional({
    example: '2026-05-15T08:00:00Z',
    description: 'Latest route start time',
  })
  @IsOptional()
  @IsString()
  LatestStartTime?: string;

  @ApiPropertyOptional({
    example: '150',
    description: 'Max bag capacity for this vehicle',
  })
  @IsOptional()
  @IsString()
  Capacities?: string;

  @ApiPropertyOptional({ example: 5, description: 'Max number of orders' })
  @IsOptional()
  @IsInt()
  MaxOrderCount?: number;

  @ApiPropertyOptional({
    example: 300,
    description: 'Max total route time in minutes',
  })
  @IsOptional()
  @IsInt()
  MaxTotalTime?: number;

  @ApiPropertyOptional({
    example: 200,
    description: 'Max total route distance in kilometres',
  })
  @IsOptional()
  @IsInt()
  MaxTotalDistance?: number;
}

// ─── VRP Request ─────────────────────────────────────────────────────────────

export class SolveVrpDto {
  @ApiProperty({
    type: [VrpOrderDto],
    description: 'Pickup orders to assign to vehicles',
  })
  @IsArray()
  orders: VrpOrderDto[];

  @ApiProperty({
    type: [VrpDepotDto],
    description: 'Depot locations (vehicle start/end points)',
  })
  @IsArray()
  depots: VrpDepotDto[];

  @ApiProperty({
    type: [VrpRouteDto],
    description: 'Available vehicles / routes',
  })
  @IsArray()
  routes: VrpRouteDto[];

  @ApiPropertyOptional({
    example: false,
    description: 'Use async job submission (recommended for >150 orders)',
  })
  @IsOptional()
  @IsBoolean()
  async?: boolean;
}
