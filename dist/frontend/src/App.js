"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = App;
const react_1 = require("react");
const LoginForm_1 = __importDefault(require("./components/LoginForm"));
const SolvePanel_1 = __importDefault(require("./components/SolvePanel"));
require("./App.css");
const VrpMap = (0, react_1.lazy)(() => import('./components/VrpMap'));
function App() {
    const [token, setToken] = (0, react_1.useState)(null);
    const [solveInput, setSolveInput] = (0, react_1.useState)(null);
    const [result, setResult] = (0, react_1.useState)(null);
    if (!token) {
        return <LoginForm_1.default onLogin={setToken}/>;
    }
    function handleResult(input, res) {
        setSolveInput(input);
        setResult(res);
    }
    return (<div className="dashboard">
      <SolvePanel_1.default token={token} onResult={handleResult} onLogout={() => {
            setToken(null);
            setSolveInput(null);
            setResult(null);
        }}/>

      <main className="mapContainer">
        <react_1.Suspense fallback={<div className="mapLoading">Loading map…</div>}>
          <VrpMap token={token} solveInput={solveInput} result={result}/>
        </react_1.Suspense>
      </main>
    </div>);
}
//# sourceMappingURL=App.js.map