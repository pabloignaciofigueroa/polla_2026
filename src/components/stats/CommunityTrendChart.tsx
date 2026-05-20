import { canViewCommunityTrends } from "@features/auth-gate/confirmationGate";
import { usePredictionStore } from "@stores/predictionStore";

export default function CommunityTrendChart() {
  const isLocked = usePredictionStore((s) => s.isLocked);
  const confirmedAt = usePredictionStore((s) => s.confirmedAt);
  const visible = canViewCommunityTrends({ id: "self", isLocked, confirmedAt });

  return (
    <div className="data-panel data-panel--friendly">
      <div className="data-panel__header">
        <span className="data-panel__title">Comunidad</span>
        <span className="data-panel__status">{visible ? "desbloqueado" : "bloqueado"}</span>
      </div>

      {visible ? (
        <div className="friendly-community">
          <strong>Ya puedes mirar a los demas.</strong>
          <p>
            Pronto mostraremos marcadores mas repetidos, grupos mas discutidos y partidos
            donde todos se fueron por el empate.
          </p>
        </div>
      ) : (
        <div className="friendly-community friendly-community--locked">
          <strong>Primero juega a ciegas.</strong>
          <p>
            Confirma tus predicciones para desbloquear tendencias comunitarias. Asi nadie copia
            antes de cerrar su propia jugada.
          </p>
          <a href="/predicciones">Ir a predicciones</a>
        </div>
      )}
    </div>
  );
}
