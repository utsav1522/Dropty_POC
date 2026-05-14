import { Module } from '@nestjs/common';
import { ArcgisModule } from '../arcgis/arcgis.module';
import { GeocodeController } from './geocode.controller';

@Module({
  imports: [ArcgisModule],
  controllers: [GeocodeController],
})
export class GeocodeModule {}
