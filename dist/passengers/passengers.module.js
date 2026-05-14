"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PassengersModule = void 0;
const common_1 = require("@nestjs/common");
const passengers_controller_1 = require("./passengers.controller");
const passengers_service_1 = require("./passengers.service");
const arcgis_module_1 = require("../arcgis/arcgis.module");
let PassengersModule = class PassengersModule {
};
exports.PassengersModule = PassengersModule;
exports.PassengersModule = PassengersModule = __decorate([
    (0, common_1.Module)({
        imports: [arcgis_module_1.ArcgisModule],
        controllers: [passengers_controller_1.PassengersController],
        providers: [passengers_service_1.PassengersService],
        exports: [passengers_service_1.PassengersService],
    })
], PassengersModule);
//# sourceMappingURL=passengers.module.js.map