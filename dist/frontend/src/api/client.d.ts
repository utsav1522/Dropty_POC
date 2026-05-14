import type { LoginRequest, LoginResponse, SolveVrpRequest, VrpSolveResult } from '../types';
export declare function login(payload: LoginRequest): Promise<LoginResponse>;
export declare function solveVrp(token: string, payload: SolveVrpRequest): Promise<VrpSolveResult>;
