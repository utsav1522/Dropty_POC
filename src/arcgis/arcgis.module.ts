import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ArcgisAuthService } from './arcgis-auth.service';
import { ArcgisVrpService } from './arcgis-vrp.service';
import { ArcgisGeocodeService } from './arcgis-geocode.service';

@Module({
  imports: [ConfigModule],
  providers: [ArcgisAuthService, ArcgisVrpService, ArcgisGeocodeService],
  exports: [ArcgisAuthService, ArcgisVrpService, ArcgisGeocodeService],
})
export class ArcgisModule {}
