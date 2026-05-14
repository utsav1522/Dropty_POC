"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
    }));
    app.enableCors();
    app.enableVersioning({ type: common_1.VersioningType.URI });
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Dropty Routing API')
        .setDescription(`## Dropty Luggage Pickup & Dispatch Platform\n\n` +
        `Powered by **ArcGIS Online VRP Routing Services**.\n\n` +
        `### How to use\n` +
        `1. **POST /v1/auth/token** — provide your ArcGIS username & password to get a token\n` +
        `2. **POST /v1/vrp/solve** — submit orders, depots and vehicles to optimise routes`)
        .setVersion('1.0')
        .addTag('Auth', 'ArcGIS token management')
        .addTag('Geocode', 'Convert passenger addresses to coordinates')
        .addTag('VRP', 'ArcGIS Vehicle Routing Problem optimization')
        .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'ArcGIS Token' }, 'arcgis-token')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api/docs', app, document, {
        swaggerOptions: {
            persistAuthorization: true,
            tagsSorter: 'alpha',
            operationsSorter: 'alpha',
        },
    });
    const port = process.env.PORT ?? 3000;
    await app.listen(port);
    console.log(`\n🚀 Dropty Routing API running on: http://localhost:${port}`);
    console.log(`📖 Swagger UI available at:       http://localhost:${port}/api/docs\n`);
}
bootstrap();
//# sourceMappingURL=main.js.map