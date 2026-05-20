import { getBackendMode } from "@services/backend/backendMode";

export default function ApiSyncStatus() {
  const mode = getBackendMode();
  return (
    <div className="admin-panel">
      <div className="admin-panel__heading">backend & sync</div>
      <div className="admin-row"><span className="admin-row__key">modo</span><span>{mode.toUpperCase()}</span></div>
      <div className="admin-row"><span className="admin-row__key">supabase</span><span>{mode === "supabase" ? "✓ conectado" : "no configurado"}</span></div>
      <div className="admin-row"><span className="admin-row__key">odds provider</span><span>mock</span></div>
      <div className="admin-row"><span className="admin-row__key">results provider</span><span>mock</span></div>
    </div>
  );
}
