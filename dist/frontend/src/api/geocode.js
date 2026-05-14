"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.geocodeAddress = geocodeAddress;
const axios_1 = __importDefault(require("axios"));
async function geocodeAddress(token, payload) {
    const { data } = await axios_1.default.post('/v1/geocode/address', payload, {
        headers: { Authorization: `Bearer ${token}` },
        timeout: 15_000,
    });
    return data;
}
//# sourceMappingURL=geocode.js.map