import '@arcgis/core/assets/esri/themes/dark/main.css';
import type { SolveVrpRequest, VrpSolveResult } from '../types';
interface Props {
    token?: string;
    solveInput: SolveVrpRequest | null;
    result: VrpSolveResult | null;
}
export default function VrpMap({ solveInput, result }: Props): import("react").JSX.Element;
export {};
