"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = login;
exports.solveVrp = solveVrp;
const axios_1 = __importDefault(require("axios"));
const http = axios_1.default.create({ baseURL: '/v1' });
async function login(payload) {
    const { data } = await http.post('/auth/token', payload);
    return data;
}
async function solveVrp(token, payload) {
    const { data } = await http.post('/vrp/solve', payload, {
        headers: { Authorization: `Bearer ${token}` },
        timeout: 180_000,
    });
    return data;
}
//# sourceMappingURL=client.js.map