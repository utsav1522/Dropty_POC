import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import configuration from './config/configuration';
import { ArcgisModule } from './arcgis/arcgis.module';
import { AuthModule } from './auth/auth.module';
import { RoutingModule } from './routing/routing.module';
import { GeocodeModule } from './geocode/geocode.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [configuration],
      isGlobal: true,
      envFilePath: '.env',
    }),
    ArcgisModule,
    AuthModule,
    RoutingModule,
    GeocodeModule,
  ],
})
export class AppModule {}
