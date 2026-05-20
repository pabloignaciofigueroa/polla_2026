import { usePredictionStore } from "@stores/predictionStore";
import { canViewFullRanking } from "@features/auth-gate/confirmationGate";
import OtherPredictionsTable from "./OtherPredictionsTable";
import ScoreBreakdownCard from "./ScoreBreakdownCard";
import { PARTICIPANTS_MOCK } from "@data/secplan/participants";

export default function RankingIsland() {
  const isLocked = usePredictionStore((s) => s.isLocked);
  const confirmedAt = usePredictionStore((s) => s.confirmedAt);
  const visible = canViewFullRanking({ id: "self", isLocked, confirmedAt });

  if (!visible) {
    return (
      <div className="ranking-gate">
        <div className="ranking-gate__lock">🔒</div>
        <h2 className="ranking-gate__title">Acceso bloqueado</h2>
        <p className="ranking-gate__text">
          Confirma tus predicciones primero. Una vez que cierres tu apuesta,
          se desbloquea esta sección y puedes espiar a los demás.
        </p>
        <a href="/predicciones" className="ranking-gate__cta">Ir a predicciones →</a>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--sp-5)" }}>
      <div className="podium">
        {PARTICIPANTS_MOCK.slice(0, 3).map((p, i) => (
          <div key={p.id} className={`podium__step podium__step--${i + 1}`}>
            <div className="podium__pos">{["🥇", "🥈", "🥉"][i]}</div>
            <div className="podium__name">{p.alias}</div>
            <div className="podium__score">0 pts</div>
          </div>
        ))}
      </div>

      <ScoreBreakdownCard exactCount={0} loneWolfCount={0} trendCount={0} total={0} />

      <OtherPredictionsTable />
    </div>
  );
}
