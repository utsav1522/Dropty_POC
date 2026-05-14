import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class GeocodeAddressDto {
  @ApiProperty({
    example: 'D Block, Sector 63',
    description: 'Street / block / flat details',
  })
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiPropertyOptional({
    example: 'Gautam Buddha Nagar',
    description: 'District',
  })
  @IsString()
  @IsOptional()
  district?: string;

  @ApiProperty({ example: 'Noida', description: 'City' })
  @IsString()
  @IsNotEmpty()
  city: string;

  @ApiProperty({ example: 'Uttar Pradesh', description: 'State' })
  @IsString()
  @IsNotEmpty()
  state: string;

  @ApiPropertyOptional({
    example: 'India',
    description: 'Country (defaults to India)',
  })
  @IsString()
  @IsOptional()
  country?: string;

  @ApiPropertyOptional({
    example: '201301',
    description: 'Pin code / postal code',
  })
  @IsString()
  @IsOptional()
  pinCode?: string;
}
