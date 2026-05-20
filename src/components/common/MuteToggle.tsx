import { useAudioStore } from "@stores/audioStore";

export default function MuteToggle() {
  const muted = useAudioStore((s) => s.muted);
  const toggle = useAudioStore((s) => s.toggleMute);

  return (
    <button
      type="button"
      onClick={toggle}
      className="mute-toggle"
      aria-pressed={!muted}
      aria-label={muted ? "Activar sonido" : "Silenciar"}
      title={muted ? "Activar sonido" : "Silenciar"}
    >
      <span aria-hidden="true">{muted ? "🔇" : "🔊"}</span>
      <style>{`
        .mute-toggle {
          width: 40px;
          height: 40px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--r-md);
          cursor: pointer;
          transition: all 0.2s var(--ease-out);
        }
        .mute-toggle:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: scale(1.05);
        }
        .mute-toggle[aria-pressed="true"] {
          border-color: var(--section-accent, var(--c-gold));
          color: var(--section-accent, var(--c-gold));
        }
      `}</style>
    </button>
  );
}
