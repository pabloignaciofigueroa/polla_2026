interface Props {
  exactCount: number;
  loneWolfCount: number;
  trendCount: number;
  total: number;
}

export default function ScoreBreakdownCard({ exactCount, loneWolfCount, trendCount, total }: Props) {
  return (
    <div style={{
      padding: "var(--sp-4)", background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,215,0,0.18)",
      borderRadius: "var(--r-md)", display: "flex", gap: "var(--sp-4)", flexWrap: "wrap"
    }}>
      <div style={{ flex: 1, minWidth: 120 }}><strong style={{ color: "#ffd700", fontFamily: "var(--font-display)", fontSize: "var(--fs-2xl)" }}>{total}</strong><div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--fs-xs)", color: "rgba(255,248,220,0.6)" }}>TOTAL</div></div>
      <div style={{ flex: 1, minWidth: 120 }}><strong style={{ color: "#ffd700", fontFamily: "var(--font-display)" }}>{exactCount}</strong><div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--fs-xs)", color: "rgba(255,248,220,0.6)" }}>EXACTOS</div></div>
      <div style={{ flex: 1, minWidth: 120 }}><strong style={{ color: "#ffd700", fontFamily: "var(--font-display)" }}>{loneWolfCount}</strong><div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--fs-xs)", color: "rgba(255,248,220,0.6)" }}>LONE WOLF</div></div>
      <div style={{ flex: 1, minWidth: 120 }}><strong style={{ color: "#ffd700", fontFamily: "var(--font-display)" }}>{trendCount}</strong><div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--fs-xs)", color: "rgba(255,248,220,0.6)" }}>TENDENCIAS</div></div>
    </div>
  );
}
