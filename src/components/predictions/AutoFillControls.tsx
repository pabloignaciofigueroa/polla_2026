import { getMatchesByGroup } from "@data/worldcup/matches";
import type { GroupCode } from "@data/worldcup/groups";
import { randomFillBatch } from "@features/autofill/randomAutofill";
import { probabilityFillBatch } from "@features/autofill/probabilityAutofill";
import { usePredictionStore } from "@stores/predictionStore";
import { useUIStore } from "@stores/uiStore";
import { playSound } from "@lib/audio/soundBank";

interface Props {
  groupCode: GroupCode;
}

export default function AutoFillControls({ groupCode }: Props) {
  const setMany = usePredictionStore((s) => s.setManyPredictions);
  const locked = usePredictionStore((s) => s.isLocked);
  const toast = useUIStore((s) => s.pushToast);

  function applyRandom() {
    if (locked) return;
    const matches = getMatchesByGroup(groupCode);
    const suggestions = randomFillBatch(matches);
    setMany(
      suggestions.map((s) => ({
        matchId: s.matchId,
        homeScore: s.homeScore,
        awayScore: s.awayScore,
        source: "random",
      })),
    );
    playSound("scorePick");
    toast("info", `🎲 Random aplicado al grupo ${groupCode}`);
  }

  function applyProbability() {
    if (locked) return;
    const matches = getMatchesByGroup(groupCode);
    const suggestions = probabilityFillBatch(matches);
    setMany(
      suggestions.map((s) => ({
        matchId: s.matchId,
        homeScore: s.homeScore,
        awayScore: s.awayScore,
        source: "probability",
      })),
    );
    playSound("scorePick");
    toast("info", `📊 Cuotas aplicadas al grupo ${groupCode}`);
  }

  function clearGroup() {
    if (locked) return;
    const matches = getMatchesByGroup(groupCode);
    setMany(
      matches.map((m) => ({
        matchId: m.id,
        homeScore: null,
        awayScore: null,
        source: "manual",
      })),
    );
    toast("warning", `Grupo ${groupCode} limpiado`);
  }

  return (
    <div className="autofill-bar">
      <span className="autofill-bar__label">Auto-relleno grupo {groupCode}</span>
      <div style={{ display: "flex", gap: "var(--sp-2)", flexWrap: "wrap" }}>
        <button type="button" className="autofill-btn" onClick={applyRandom} disabled={locked}>
          🎲 Random
        </button>
        <button
          type="button"
          className="autofill-btn autofill-btn--stat"
          onClick={applyProbability}
          disabled={locked}
        >
          📊 Estadística
        </button>
        <button type="button" className="autofill-btn autofill-btn--clear" onClick={clearGroup} disabled={locked}>
          ✕ Limpiar
        </button>
      </div>
    </div>
  );
}
