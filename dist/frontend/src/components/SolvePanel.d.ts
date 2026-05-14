import type { SolveVrpRequest, VrpSolveResult } from '../types';
interface Props {
    token: string;
    onResult: (input: SolveVrpRequest, result: VrpSolveResult) => void;
    onLogout: () => void;
}
export default function SolvePanel({ token, onResult, onLogout }: Props): import("react").JSX.Element;
export {};
