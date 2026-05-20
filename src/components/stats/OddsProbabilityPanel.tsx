import { MATCHES } from "@data/worldcup/matches";
import { getTeam } from "@data/worldcup/teams";
import { MOCK_ODDS } from "@data/odds/mockOdds";
import { tripletFromOdds } from "@features/autofill/oddsToProbability";

function labelForProb(home: number, draw: number, away: number) {
  const max = Math.max(home, draw, away);
  if (max === draw || max < 0.42) return "Parejo";
  return max === home ? "Local leve" : "Visita leve";
}

export default function OddsProbabilityPanel() {
  const top = MATCHES.slice(0, 6);

  return (
    <div className="data-panel">
      <div className="data-panel__header">
        <span className="data-panel__title">Primeros partidos</span>
        <span className="data-panel__status">pistas rapidas</span>
      </div>

      <div className="friendly-odds-list">
        {top.map((match) => {
          const odds = MOCK_ODDS.find((item) => item.matchId === match.id)!;
          const probability = tripletFromOdds(odds.homeWin, odds.draw, odds.awayWin);
          const home = getTeam(match.homeTeamId)!;
          const away = getTeam(match.awayTeamId)!;
          const label = labelForProb(probability.home, probability.draw, probability.away);

          return (
            <article className="friendly-odds-row" key={match.id}>
              <div className="friendly-odds-row__teams">
                <img src={`/flags/${home.id}.png`} alt="" />
                <strong>{home.shortName}</strong>
                <span>vs</span>
                <strong>{away.shortName}</strong>
                <img src={`/flags/${away.id}.png`} alt="" />
              </div>

              <div className="friendly-odds-row__bars" aria-label={`${home.name} versus ${away.name}`}>
                <span style={{ width: `${probability.home * 100}%` }} title={`${home.name}: ${(probability.home * 100).toFixed(0)}%`} />
                <span style={{ width: `${probability.draw * 100}%` }} title={`Empate: ${(probability.draw * 100).toFixed(0)}%`} />
                <span style={{ width: `${probability.away * 100}%` }} title={`${away.name}: ${(probability.away * 100).toFixed(0)}%`} />
              </div>

              <div className="friendly-odds-row__meta">
                <span>{label}</span>
                <small>
                  {Math.round(probability.home * 100)} / {Math.round(probability.draw * 100)} / {Math.round(probability.away * 100)}
                </small>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
