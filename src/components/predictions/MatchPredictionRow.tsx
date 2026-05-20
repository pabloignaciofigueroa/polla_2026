import { useEffect, useState } from "react";
import { getTeam } from "@data/worldcup/teams";
import { usePredictionStore } from "@stores/predictionStore";
import { playSound } from "@lib/audio/soundBank";

interface Props {
  matchId: string;
  homeTeamId: string;
  awayTeamId: string;
}

function clampScore(n: number): number {
  if (Number.isNaN(n)) return 0;
  return Math.max(0, Math.min(20, Math.round(n)));
}

function normalizeScoreInput(value: string): string {
  return value.replace(/\D/g, "").slice(0, 2);
}

export default function MatchPredictionRow({ matchId, homeTeamId, awayTeamId }: Props) {
  const home = getTeam(homeTeamId)!;
  const away = getTeam(awayTeamId)!;
  const setPrediction = usePredictionStore((s) => s.setPrediction);
  const stored = usePredictionStore((s) => s.predictions[matchId]);
  const locked = usePredictionStore((s) => s.isLocked);

  const [homeScore, setHomeScore] = useState<string>(stored?.homeScore?.toString() ?? "");
  const [awayScore, setAwayScore] = useState<string>(stored?.awayScore?.toString() ?? "");

  useEffect(() => {
    setHomeScore(stored?.homeScore?.toString() ?? "");
    setAwayScore(stored?.awayScore?.toString() ?? "");
  }, [stored?.homeScore, stored?.awayScore]);

  function commit(rawH: string, rawA: string, source: "manual" = "manual") {
    if (locked) return;
    const h = rawH === "" ? null : clampScore(parseInt(rawH, 10));
    const a = rawA === "" ? null : clampScore(parseInt(rawA, 10));
    setPrediction({ matchId, homeScore: h, awayScore: a, source });
    if (h !== null && a !== null) playSound("scorePick", { volume: 0.4 });
  }

  const filled = stored?.homeScore !== null && stored?.awayScore !== null;

  return (
    <div className="match-row" data-filled={filled}>
      <div className="match-row__team">
        <img className="match-row__flag" src={`/flags/${home.id}.png`} alt="" aria-hidden="true" />
        <span className="match-row__name">{home.shortName}</span>
      </div>
      <div className="match-row__score-block">
        <input
          className="match-row__score"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          placeholder="–"
          value={homeScore}
          disabled={locked}
          onChange={(e) => {
            const v = normalizeScoreInput(e.target.value);
            setHomeScore(v);
            commit(v, awayScore);
          }}
          aria-label={`Goles ${home.name}`}
        />
        <span className="match-row__separator">:</span>
        <input
          className="match-row__score"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          placeholder="–"
          value={awayScore}
          disabled={locked}
          onChange={(e) => {
            const v = normalizeScoreInput(e.target.value);
            setAwayScore(v);
            commit(homeScore, v);
          }}
          aria-label={`Goles ${away.name}`}
        />
      </div>
      <div className="match-row__team match-row__team--away">
        <img className="match-row__flag" src={`/flags/${away.id}.png`} alt="" aria-hidden="true" />
        <span className="match-row__name">{away.shortName}</span>
      </div>
    </div>
  );
}
