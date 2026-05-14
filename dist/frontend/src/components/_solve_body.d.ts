interface Props {
    token: string;
    onResult: (input: SolveVrpRequest, result: VrpSolveResult) => void;
    onLogout: () => void;
}
export default function SolvePanel({ token, onResult, onLogout }: Props): boolean;
export {};
