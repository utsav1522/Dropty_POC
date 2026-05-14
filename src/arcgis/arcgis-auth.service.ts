import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

interface TokenCache {
  token: string;
  expiresAt: number;
}

interface ArcGISTokenResponse {
  token?: string;
  expires?: number;
  error?: { code: number; message: string };
}

@Injectable()
export class ArcgisAuthService {
  private readonly logger = new Logger(ArcgisAuthService.name);
  private cache: TokenCache | null = null;

  constructor(private readonly config: ConfigService) {}

  /**
   * Returns a valid ArcGIS token using username/password authentication.
   * Token is cached internally and refreshed 60 seconds before expiry.
   * Set ARCGIS_USERNAME and ARCGIS_PASSWORD in .env
   */
  async getToken(): Promise<string> {
    if (this.cache && Date.now() < this.cache.expiresAt) {
      return this.cache.token;
    }

    const username = this.config.get<string>('arcgis.username');
    const password = this.config.get<string>('arcgis.password');
    const tokenUrl = this.config.get<string>('arcgis.tokenUrl');

    if (!username || !password) {
      throw new UnauthorizedException(
        'ArcGIS credentials not configured. Set ARCGIS_USERNAME and ARCGIS_PASSWORD in .env',
      );
    }

    const params = new URLSearchParams({
      username,
      password,
      client: 'referer',
      referer: 'https://logistics.arcgis.com',
      expiration: '120', // token lifetime in minutes
      f: 'json',
    });

    const { data } = await axios.post<ArcGISTokenResponse>(
      tokenUrl!,
      params.toString(),
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } },
    );

    if (data.error) {
      this.logger.error('ArcGIS token error', data.error);
      throw new UnauthorizedException('Failed to obtain ArcGIS token');
    }

    this.cache = {
      token: data.token!,
      // expires is an absolute Unix timestamp in milliseconds; refresh 60 s early
      expiresAt: data.expires! - 60_000,
    };

    this.logger.log('ArcGIS token refreshed (username/password)');
    return this.cache.token;
  }

  /**
   * Generates a fresh ArcGIS token for the supplied user credentials.
   * Result is NOT cached – each call contacts ArcGIS Online.
   */
  async generateTokenForUser(
    username: string,
    password: string,
  ): Promise<{ token: string; expires: number }> {
    const tokenUrl = this.config.get<string>('arcgis.tokenUrl')!;

    const params = new URLSearchParams({
      username,
      password,
      client: 'referer',
      referer: 'https://logistics.arcgis.com',
      expiration: '120',
      f: 'json',
    });

    const { data } = await axios.post<ArcGISTokenResponse>(
      tokenUrl,
      params.toString(),
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } },
    );

    if (data.error) {
      this.logger.warn(
        `ArcGIS login failed for user "${username}": ${JSON.stringify(data.error)}`,
      );
      throw new UnauthorizedException('Invalid ArcGIS username or password');
    }

    return { token: data.token!, expires: data.expires! };
  }
}
