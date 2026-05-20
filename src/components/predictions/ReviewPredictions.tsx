import { GROUPS } from "@data/worldcup/groups";
import { getMatchesByGroup } from "@data/worldcup/matches";
import { getTeam } from "@data/worldcup/teams";
import { usePredictionStore } from "@stores/predictionStore";

export default function ReviewPredictions() {
  const predictions = usePredictionStore((s) => s.predictions);
  const groupPredictions = usePredictionStore((s) => s.groupPredictions);

  const totalMatches = GROUPS.reduce((acc, g) => acc + getMatchesByGroup(g.code).length, 0);
  const filledMatches = Object.values(predictions).filter(
    (p) => p.homeScore !== null && p.awayScore !== null,
  ).length;

  const groupsFilled = Object.values(groupPredictions).filter(
    (g) => g.firstPlaceTeamId && g.secondPlaceTeamId,
  ).length;

  return (
    <div className="review">
      <div className="review__summary">
        <div className="review__metric">
          <div className="review__metric-value">{filledMatches}/{totalMatches}</div>
          <div className="review__metric-label">Partidos predichos</div>
        </div>
        <div className="review__metric">
          <div className="review__metric-value">{groupsFilled}/{GROUPS.length}</div>
          <div className="review__metric-label">Grupos con 1°/2°</div>
        </div>
        <div className="review__metric">
          <div className="review__metric-value">{Math.round((filledMatches / totalMatches) * 100)}%</div>
          <div className="review__metric-label">Progreso</div>
        </div>
      </div>

      <div className="review__groups">
        {GROUPS.map((group) => {
          const matches = getMatchesByGroup(group.code);
          return (
            <div className="review__group" key={group.code}>
              <div className="review__group-title">Grupo {group.code}</div>
              {matches.map((m) => {
                const pred = predictions[m.id];
                const home = getTeam(m.homeTeamId)!;
                const away = getTeam(m.awayTeamId)!;
                return (
                  <div className="review__match" key={m.id}>
                    <span>
                      {home.flagEmoji} {home.shortName} vs {away.shortName} {away.flagEmoji}
                    </span>
                    <span className="review__match-score">
                      {pred && pred.homeScore !== null && pred.awayScore !== null
                        ? `${pred.homeScore}-${pred.awayScore}`
                        : "— —"}
                    </span>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
