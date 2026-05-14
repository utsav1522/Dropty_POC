import axios from 'axios';
import type {
  LoginRequest,
  LoginResponse,
  SolveVrpRequest,
  VrpSolveResult,
} from '../types';

const http = axios.create({ baseURL: '/v1' });

// ─── Auth ─────────────────────────────────────────────────────────────────────

export async function login(payload: LoginRequest): Promise<LoginResponse> {
  const { data } = await http.post<LoginResponse>('/auth/token', payload);
  return data;
}

// ─── VRP ──────────────────────────────────────────────────────────────────────

export async function solveVrp(
  token: string,
  payload: SolveVrpRequest,
): Promise<VrpSolveResult> {
  const { data } = await http.post<VrpSolveResult>('/vrp/solve', payload, {
    headers: { Authorization: `Bearer ${token}` },
    // VRP can take up to 2 minutes, so set a generous timeout
    timeout: 180_000,
  });
  return data;
}
