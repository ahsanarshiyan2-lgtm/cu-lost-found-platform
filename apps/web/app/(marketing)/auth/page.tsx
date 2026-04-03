import { AuthPanel } from "../../../components/auth-panel";

export default function AuthPage() {
  return (
    <div className="page">
      <div className="topbar">
        <div>
          <div className="eyebrow">Access</div>
          <h1 className="section-title">Login and verification</h1>
        </div>
      </div>
      <AuthPanel />
    </div>
  );
}
