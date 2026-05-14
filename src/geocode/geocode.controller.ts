import {
  Body,
  Controller,
  Post,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import type { Request } from 'express';
import { ArcgisGeocodeService } from '../arcgis/arcgis-geocode.service';
import { GeocodeAddressDto } from './dto/geocode-address.dto';

@ApiTags('Geocode')
@ApiBearerAuth('arcgis-token')
@Controller({ path: 'geocode', version: '1' })
export class GeocodeController {
  constructor(private readonly geocodeSvc: ArcgisGeocodeService) {}

  @Post('address')
  @ApiOperation({
    summary: 'Convert a passenger address to coordinates',
    description: [
      'Accepts structured address fields (street, district, city, state, country, pin code)',
      'and returns precise latitude/longitude using the ArcGIS World Geocoding Service.',
      '',
      '**Authentication:** Include the ArcGIS Bearer token from `/v1/auth/token`.',
    ].join('\n'),
  })
  @ApiBody({
    type: GeocodeAddressDto,
    examples: {
      noida_sector63: {
        summary: 'Dropty Warehouse — Sector 63 Noida',
        value: {
          address: 'D Block, Sector 63',
          district: 'Gautam Buddha Nagar',
          city: 'Noida',
          state: 'Uttar Pradesh',
          country: 'India',
          pinCode: '201301',
        },
      },
      delhi_connaught: {
        summary: 'Sample passenger — Connaught Place Delhi',
        value: {
          address: 'Block A, Connaught Place',
          city: 'New Delhi',
          state: 'Delhi',
          country: 'India',
          pinCode: '110001',
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Geocoded coordinates',
    schema: {
      example: {
        address: 'D Block, Sector 63, Noida, Uttar Pradesh 201301',
        longitude: 77.3744,
        latitude: 28.6275,
        score: 90.5,
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Address could not be geocoded' })
  @ApiResponse({ status: 401, description: 'Missing or invalid Bearer token' })
  async geocodeAddress(@Body() dto: GeocodeAddressDto, @Req() req: Request) {
    const auth = req.headers['authorization'];
    if (!auth?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Bearer token required');
    }
    const token = auth.slice(7);

    // Build a single-line address string for the geocoder
    const parts = [
      dto.address,
      dto.district,
      dto.city,
      dto.state,
      dto.pinCode,
      dto.country ?? 'India',
    ].filter(Boolean);

    const singleLine = parts.join(', ');
    return this.geocodeSvc.geocodeAddressWithToken(singleLine, token);
  }
}
