"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const configService = app.get(config_1.ConfigService);
    const port = Number(configService.get("PORT", "3000"));
    const prefix = configService.get("API_PREFIX", "api/v1");
    const origins = configService
        .get("FRONTEND_ORIGIN", "http://localhost:3001")
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean);
    app.setGlobalPrefix(prefix);
    app.enableCors({
        origin: origins,
        credentials: true,
        methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    app.enableShutdownHooks();
    await app.listen(port);
    common_1.Logger.log(`Backend running on http://localhost:${port}/${prefix}`, "Bootstrap");
}
void bootstrap();
