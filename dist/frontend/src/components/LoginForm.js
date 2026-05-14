"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = LoginForm;
const react_1 = require("react");
const client_1 = require("../api/client");
const LoginForm_module_css_1 = __importDefault(require("./LoginForm.module.css"));
function LoginForm({ onLogin }) {
    const [username, setUsername] = (0, react_1.useState)('');
    const [password, setPassword] = (0, react_1.useState)('');
    const [loading, setLoading] = (0, react_1.useState)(false);
    const [error, setError] = (0, react_1.useState)(null);
    async function handleSubmit(e) {
        e.preventDefault();
        setError(null);
        setLoading(true);
        try {
            const res = await (0, client_1.login)({ username, password });
            onLogin(res.token);
        }
        catch (err) {
            const msg = err instanceof Error ? err.message : 'Login failed. Check credentials.';
            setError(msg);
        }
        finally {
            setLoading(false);
        }
    }
    return (<div className={LoginForm_module_css_1.default.wrapper}>
      <div className={LoginForm_module_css_1.default.card}>
        <div className={LoginForm_module_css_1.default.logo}>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <rect width="40" height="40" rx="10" fill="#4A90D9"/>
            <path d="M12 28L20 12L28 28" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M15 23H25" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
        </div>
        <h1 className={LoginForm_module_css_1.default.title}>Dropty Routing</h1>
        <p className={LoginForm_module_css_1.default.subtitle}>Sign in with your ArcGIS account</p>

        <form onSubmit={handleSubmit} className={LoginForm_module_css_1.default.form}>
          <div className={LoginForm_module_css_1.default.field}>
            <label htmlFor="username">Username</label>
            <input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="ArcGIS username" required autoFocus/>
          </div>

          <div className={LoginForm_module_css_1.default.field}>
            <label htmlFor="password">Password</label>
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="ArcGIS password" required/>
          </div>

          {error && <p className={LoginForm_module_css_1.default.error}>{error}</p>}

          <button type="submit" className={LoginForm_module_css_1.default.btn} disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>);
}
//# sourceMappingURL=LoginForm.js.map