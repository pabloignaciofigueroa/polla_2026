import OddsProbabilityPanel from "./OddsProbabilityPanel";
import CommunityTrendChart from "./CommunityTrendChart";

export default function DataCenterIsland() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "var(--sp-4)" }}>
      <OddsProbabilityPanel />
      <CommunityTrendChart />
    </div>
  );
}
