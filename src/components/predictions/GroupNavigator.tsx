import { GROUP_CODES, type GroupCode } from "@data/worldcup/groups";
import { getMatchesByGroup } from "@data/worldcup/matches";
import { usePredictionStore } from "@stores/predictionStore";

interface Props {
  current: GroupCode | "review";
  onChange: (g: GroupCode | "review") => void;
}

export default function GroupNavigator({ current, onChange }: Props) {
  const predictions = usePredictionStore((s) => s.predictions);

  function groupCompleted(code: GroupCode): boolean {
    const matches = getMatchesByGroup(code);
    return matches.every((m) => {
      const p = predictions[m.id];
      return p && p.homeScore !== null && p.awayScore !== null;
    });
  }

  return (
    <div className="wizard__nav" role="tablist" aria-label="Grupos">
      {GROUP_CODES.map((g) => (
        <button
          key={g}
          type="button"
          role="tab"
          className="wizard__nav-btn"
          data-active={current === g}
          data-completed={groupCompleted(g)}
          aria-selected={current === g}
          onClick={() => onChange(g)}
        >
          {g}
        </button>
      ))}
      <button
        type="button"
        className="wizard__nav-btn"
        data-active={current === "review"}
        onClick={() => onChange("review")}
        title="Revisar"
        style={{ width: "auto", padding: "0 14px" }}
      >
        ✓
      </button>
    </div>
  );
}
