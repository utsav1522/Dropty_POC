import { NestFactory } from '@nestjs/core';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  // Enable CORS for dashboard clients
  app.enableCors();

  // URI versioning
  app.enableVersioning({ type: VersioningType.URI });

  // ─── Swagger / OpenAPI ─────────────────────────────────────────────────────
  const config = new DocumentBuilder()
    .setTitle('Dropty Routing API')
    .setDescription(
      `## Dropty Luggage Pickup & Dispatch Platform\n\n` +
        `Powered by **ArcGIS Online VRP Routing Services**.\n\n` +
        `### How to use\n` +
        `1. **POST /v1/auth/token** — provide your ArcGIS username & password to get a token\n` +
        `2. **POST /v1/vrp/solve** — submit orders, depots and vehicles to optimise routes`,
    )
    .setVersion('1.0')
    .addTag('Auth', 'ArcGIS token management')
    .addTag('Geocode', 'Convert passenger addresses to coordinates')
    .addTag('VRP', 'ArcGIS Vehicle Routing Problem optimization')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'ArcGIS Token' },
      'arcgis-token',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      tagsSorter: 'alpha',
      operationsSorter: 'alpha',
    },
  });

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`\n🚀 Dropty Routing API running on: http://localhost:${port}`);
  console.log(
    `📖 Swagger UI available at:       http://localhost:${port}/api/docs\n`,
  );
}

bootstrap();
