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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const arcgis_auth_service_1 = require("../arcgis/arcgis-auth.service");
const login_dto_1 = require("./dto/login.dto");
let AuthController = class AuthController {
    authSvc;
    constructor(authSvc) {
        this.authSvc = authSvc;
    }
    async getToken(dto) {
        const { token, expires } = await this.authSvc.generateTokenForUser(dto.username, dto.password);
        return {
            token,
            expires,
            expiresIn: '120 minutes',
        };
    }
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
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Post)('token'),
    (0, swagger_1.ApiOperation)({
        summary: 'Obtain ArcGIS access token',
        description: 'Authenticates with ArcGIS Online using the supplied username and password ' +
            'and returns a bearer token valid for 120 minutes.',
    }),
    (0, swagger_1.ApiBody)({ type: login_dto_1.LoginDto }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Token generated successfully',
        schema: {
            example: {
                token: 'eyJhb...',
                expires: 1715623200000,
                expiresIn: '120 minutes',
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Invalid ArcGIS username or password',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [login_dto_1.LoginDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "getToken", null);
__decorate([
    (0, common_1.Get)('status'),
    (0, swagger_1.ApiOperation)({
        summary: 'Check ArcGIS credential configuration status',
        description: 'Verifies that ArcGIS credentials are configured in environment variables.',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "status", null);
exports.AuthController = AuthController = __decorate([
    (0, swagger_1.ApiTags)('Auth'),
    (0, common_1.Controller)({ path: 'auth', version: '1' }),
    __metadata("design:paramtypes", [arcgis_auth_service_1.ArcgisAuthService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map