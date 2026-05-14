import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ArcgisAuthService } from '../arcgis/arcgis-auth.service';
import { LoginDto } from './dto/login.dto';

@ApiTags('Auth')
@Controller({ path: 'auth', version: '1' })
export class AuthController {
  constructor(private readonly authSvc: ArcgisAuthService) {}

  @Post('token')
  @ApiOperation({
    summary: 'Obtain ArcGIS access token',
    description:
      'Authenticates with ArcGIS Online using the supplied username and password ' +
      'and returns a bearer token valid for 120 minutes.',
  })
  @ApiBody({ type: LoginDto })
  @ApiResponse({
    status: 201,
    description: 'Token generated successfully',
    schema: {
      example: {
        token: 'eyJhb...',
        expires: 1715623200000,
        expiresIn: '120 minutes',
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: 'Invalid ArcGIS username or password',
  })
  async getToken(@Body() dto: LoginDto) {
    const { token, expires } = await this.authSvc.generateTokenForUser(
      dto.username,
      dto.password,
    );
    return {
      token,
      expires,
      expiresIn: '120 minutes',
    };
  }

  @Get('status')
  @ApiOperation({
    summary: 'Check ArcGIS credential configuration status',
    description:
      'Verifies that ArcGIS credentials are configured in environment variables.',
  })
  status() {
    const username = process.env.ARCGIS_USERNAME;
    const configured = !!username && username !== 'your_arcgis_username_here';
    return {
      configured,
      message: configured
        ? 'ArcGIS credentials are configured'
        : 'Set ARCGIS_USERNAME and ARCGIS_PASSWORD in .env to enable live ArcGIS calls',
    };
  }
}
