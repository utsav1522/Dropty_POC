"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeocodeModule = void 0;
const common_1 = require("@nestjs/common");
const arcgis_module_1 = require("../arcgis/arcgis.module");
const geocode_controller_1 = require("./geocode.controller");
let GeocodeModule = class GeocodeModule {
};
exports.GeocodeModule = GeocodeModule;
exports.GeocodeModule = GeocodeModule = __decorate([
    (0, common_1.Module)({
        imports: [arcgis_module_1.ArcgisModule],
        controllers: [geocode_controller_1.GeocodeController],
    })
], GeocodeModule);
//# sourceMappingURL=geocode.module.js.map