import { useState, lazy, Suspense } from 'react';
import LoginForm from './components/LoginForm';
import SolvePanel from './components/SolvePanel';
import type { SolveVrpRequest, VrpSolveResult } from './types';
import './App.css';

// Lazy-load the ArcGIS map so the login screen loads instantly
const VrpMap = lazy(() => import('./components/VrpMap'));

export default function App() {
  const [token, setToken] = useState<string | null>(null);
  const [solveInput, setSolveInput] = useState<SolveVrpRequest | null>(null);
  const [result, setResult] = useState<VrpSolveResult | null>(null);

  if (!token) {
    return <LoginForm onLogin={setToken} />;
  }

  function handleResult(input: SolveVrpRequest, res: VrpSolveResult) {
    setSolveInput(input);
    setResult(res);
  }

  return (
    <div className="dashboard">
      <SolvePanel
        token={token}
        onResult={handleResult}
        onLogout={() => {
          setToken(null);
          setSolveInput(null);
          setResult(null);
        }}
      />

      <main className="mapContainer">
        <Suspense fallback={<div className="mapLoading">Loading map…</div>}>
          <VrpMap token={token} solveInput={solveInput} result={result} />
        </Suspense>
      </main>
    </div>
  );
}
