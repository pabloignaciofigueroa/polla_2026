import { usePredictionStore } from "@stores/predictionStore";
import { useUIStore } from "@stores/uiStore";

export default function ExportDataPanel() {
  const state = usePredictionStore();
  const toast = useUIStore((s) => s.pushToast);

  function downloadJson() {
    const payload = {
      participantId: state.participantId,
      characterId: state.characterId,
      predictions: state.predictions,
      groupPredictions: state.groupPredictions,
      confirmedAt: state.confirmedAt,
      isLocked: state.isLocked,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `secplan2026-predicciones-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast("success", "Exportado");
  }

  function resetAll() {
    const ok = window.confirm("¿Borrar todas las predicciones locales? Esta acción es irreversible.");
    if (!ok) return;
    state.reset();
    toast("warning", "Estado limpio");
  }

  return (
    <div className="admin-panel">
      <div className="admin-panel__heading">datos locales</div>
      <div className="admin-row"><span className="admin-row__key">predicciones</span><span>{Object.keys(state.predictions).length}</span></div>
      <div className="admin-row"><span className="admin-row__key">bloqueado</span><span>{state.isLocked ? "sí" : "no"}</span></div>
      <div style={{ display: "flex", gap: "var(--sp-2)", flexWrap: "wrap", marginTop: "var(--sp-3)" }}>
        <button className="admin-btn" onClick={downloadJson}>Exportar JSON</button>
        <button className="admin-btn" onClick={resetAll} style={{ borderColor: "rgba(255,59,59,0.4)", color: "#ffd0d0" }}>
          Reset local
        </button>
      </div>
    </div>
  );
}
