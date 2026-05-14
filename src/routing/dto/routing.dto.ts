import { IsString, IsNotEmpty, IsNumber, IsOptional, IsArray } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class GeocodeAddressDto {
  @ApiProperty({ example: '42 MG Road, Bangalore, India', description: 'Address to geocode' })
  @IsString()
  @IsNotEmpty()
  address: string;
}

export class BatchGeocodeDto {
  @ApiProperty({ example: ['42 MG Road, Bangalore', 'Kempegowda International Airport, Bengaluru'], isArray: true })
  @IsArray()
  @IsString({ each: true })
  addresses: string[];
}

export class ReverseGeocodeDto {
  @ApiProperty({ example: 77.5946, description: 'Longitude (WGS84)' })
  @IsNumber()
  longitude: number;

  @ApiProperty({ example: 12.9716, description: 'Latitude (WGS84)' })
  @IsNumber()
  latitude: number;
}

export class RouteStopDto {
  @ApiProperty({ example: 77.5946 })
  @IsNumber()
  longitude: number;

  @ApiProperty({ example: 12.9716 })
  @IsNumber()
  latitude: number;

  @ApiPropertyOptional({ example: 'Pickup: Rajesh Kumar' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ example: '2026-05-15T08:00:00Z', description: 'Earliest arrival (time window start)' })
  @IsOptional()
  @IsString()
  timeWindowStart?: string;

  @ApiPropertyOptional({ example: '2026-05-15T10:00:00Z', description: 'Latest arrival (time window end)' })
  @IsOptional()
  @IsString()
  timeWindowEnd?: string;
}

export class SolveRouteDto {
  @ApiProperty({ type: [RouteStopDto], description: 'Ordered list of stops (min 2)' })
  @IsArray()
  stops: RouteStopDto[];

  @ApiPropertyOptional({
    enum: ['Driving Time', 'Driving Distance', 'Trucking Time', 'Trucking Distance'],
    example: 'Driving Time',
  })
  @IsOptional()
  @IsString()
  travelMode?: 'Driving Time' | 'Driving Distance' | 'Trucking Time' | 'Trucking Distance';

  @ApiPropertyOptional({ example: '2026-05-15T06:00:00Z', description: 'Departure time or "now"' })
  @IsOptional()
  @IsString()
  startTime?: string;

  @ApiPropertyOptional({ example: true, description: 'Include turn-by-turn directions in response' })
  @IsOptional()
  returnDirections?: boolean;
}

export class ServiceAreaDto {
  @ApiProperty({
    description: 'Facility locations for which to compute reachability polygons',
    example: [{ longitude: 77.5946, latitude: 12.9716, name: 'Depot A' }],
  })
  @IsArray()
  facilities: Array<{ longitude: number; latitude: number; name?: string }>;

  @ApiPropertyOptional({
    example: [15, 30, 60],
    description: 'Drive-time break values in minutes',
  })
  @IsOptional()
  @IsArray()
  breakValues?: number[];

  @ApiPropertyOptional({ example: '2026-05-15T07:00:00Z', description: 'Departure time for traffic-aware analysis' })
  @IsOptional()
  @IsString()
  timeOfDay?: string;
}
