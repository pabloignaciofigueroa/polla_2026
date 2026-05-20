import ApiSyncStatus from "./ApiSyncStatus";
import ResultsManager from "./ResultsManager";
import ExportDataPanel from "./ExportDataPanel";

export default function AdminPanelIsland() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "var(--sp-4)" }}>
      <ApiSyncStatus />
      <ResultsManager />
      <ExportDataPanel />
    </div>
  );
}
