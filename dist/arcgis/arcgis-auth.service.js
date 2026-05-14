"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var ArcgisAuthService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArcgisAuthService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = __importDefault(require("axios"));
let ArcgisAuthService = ArcgisAuthService_1 = class ArcgisAuthService {
    config;
    logger = new common_1.Logger(ArcgisAuthService_1.name);
    cache = null;
    constructor(config) {
        this.config = config;
    }
    async getToken() {
        if (this.cache && Date.now() < this.cache.expiresAt) {
            return this.cache.token;
        }
        const username = this.config.get('arcgis.username');
        const password = this.config.get('arcgis.password');
        const tokenUrl = this.config.get('arcgis.tokenUrl');
        if (!username || !password) {
            throw new common_1.UnauthorizedException('ArcGIS credentials not configured. Set ARCGIS_USERNAME and ARCGIS_PASSWORD in .env');
        }
        const params = new URLSearchParams({
            username,
            password,
            client: 'referer',
            referer: 'https://logistics.arcgis.com',
            expiration: '120',
            f: 'json',
        });
        const { data } = await axios_1.default.post(tokenUrl, params.toString(), { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
        if (data.error) {
            this.logger.error('ArcGIS token error', data.error);
            throw new common_1.UnauthorizedException('Failed to obtain ArcGIS token');
        }
        this.cache = {
            token: data.token,
            expiresAt: data.expires - 60_000,
        };
        this.logger.log('ArcGIS token refreshed (username/password)');
        return this.cache.token;
    }
    async generateTokenForUser(username, password) {
        const tokenUrl = this.config.get('arcgis.tokenUrl');
        const params = new URLSearchParams({
            username,
            password,
            client: 'referer',
            referer: 'https://logistics.arcgis.com',
            expiration: '120',
            f: 'json',
        });
        const { data } = await axios_1.default.post(tokenUrl, params.toString(), { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
        if (data.error) {
            this.logger.warn(`ArcGIS login failed for user "${username}": ${JSON.stringify(data.error)}`);
            throw new common_1.UnauthorizedException('Invalid ArcGIS username or password');
        }
        return { token: data.token, expires: data.expires };
    }
};
exports.ArcgisAuthService = ArcgisAuthService;
exports.ArcgisAuthService = ArcgisAuthService = ArcgisAuthService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], ArcgisAuthService);
//# sourceMappingURL=arcgis-auth.service.js.map