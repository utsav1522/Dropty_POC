import { Module } from '@nestjs/common';
import { VrpController } from './routing.controller';
import { RoutingService } from './routing.service';
import { ArcgisModule } from '../arcgis/arcgis.module';

@Module({
  imports: [ArcgisModule],
  controllers: [VrpController],
  providers: [RoutingService],
})
export class RoutingModule {}
