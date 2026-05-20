import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { PARTICIPANTS_MOCK } from "@data/secplan/participants";
import { CHARACTER_STATS } from "@data/secplan/characterStats";
import { usePredictionStore } from "@stores/predictionStore";

interface Props {
  onConfirm?: () => void;
}

type Participant = (typeof PARTICIPANTS_MOCK)[number];

export default function CharacterSelectIsland({ onConfirm }: Props) {
  const { participantId, characterId, selectCharacter, isLocked } = usePredictionStore();
  const [selected, setSelected] = useState<Participant | null>(() =>
    PARTICIPANTS_MOCK.find((p) => p.id === participantId && p.characterId === characterId) ?? null,
  );
  const [confirmed, setConfirmed] = useState<Participant | null>(() =>
    PARTICIPANTS_MOCK.find((p) => p.id === participantId && p.characterId === characterId) ?? null,
  );

  const selectedStats = useMemo(
    () => CHARACTER_STATS.find((s) => s.characterId === selected?.characterId),
    [selected],
  );

  function pick(participant: Participant) {
    if (isLocked) return;
    setSelected(participant);
    selectCharacter(participant.characterId, participant.id);
  }

  function confirm() {
    if (!selected) return;
    setConfirmed(selected);
  }

  return (
    <section className="arcade-character-select" aria-label="Seleccion de personaje">
      <div className="arcade-select-layout">
        <aside className={`selected-character-panel${confirmed ? " confirmed-flash" : ""}`}>
          {selected ? (
            <div className="selected-character-content" key={selected.id}>
              <div className="selected-character-art" style={{ "--player-color": selected.color } as CSSProperties}>
                {selected.imagePath ? (
                  <img className="selected-character-image" src={selected.imagePath} alt="" />
                ) : (
                  <span className="selected-character-placeholder">{selected.initials}</span>
                )}
              </div>
              <div className="selected-character-info">
                <p className="selected-character-team">{selected.alias}</p>
                <h3 className="selected-character-name">{selected.name}</h3>
                <p className="selected-character-description">
                  Perfil arcade SECPLAN listo para jugar la Polla Mundialera.
                </p>
                {selectedStats && (
                  <div className="selected-character-stats" aria-label="Estadisticas">
                    <span>VEL <strong>{selectedStats.speed}</strong></span>
                    <span>VIS <strong>{selectedStats.vision}</strong></span>
                    <span>SUERTE <strong>{selectedStats.luck}</strong></span>
                  </div>
                )}
                {confirmed && confirmed.id === selected.id && (
                  <p className="selected-character-confirmed">Jugador confirmado. Ya puedes continuar.</p>
                )}
              </div>
            </div>
          ) : (
            <div className="selected-character-empty">
              <span className="selected-character-question">?</span>
              <h3>Selecciona tu jugador</h3>
              <p>Escoge un jugador desde la grilla.</p>
            </div>
          )}

          <div className="selected-character-actions">
            <button
              type="button"
              className="confirm-character-button"
              disabled={!selected || isLocked}
              onClick={confirm}
            >
              {!selected ? "Elige un jugador" : confirmed?.id === selected.id ? "Seleccion confirmada" : "Confirmar seleccion"}
            </button>
            {confirmed && (
              <button type="button" className="continue-character-button" onClick={() => onConfirm?.()}>
                Continuar a predicciones
              </button>
            )}
          </div>
        </aside>

        <div className="character-grid-panel">
          <div className="character-grid" role="list" aria-label="Personajes disponibles">
            {PARTICIPANTS_MOCK.map((participant) => {
              const isSelected = selected?.id === participant.id;
              const isConfirmed = confirmed?.id === participant.id;

              return (
                <button
                  key={participant.id}
                  type="button"
                  className={`character-card${isSelected ? " is-selected" : ""}${isConfirmed ? " is-confirmed" : ""}`}
                  onClick={() => pick(participant)}
                  disabled={isLocked}
                  title={`${participant.name} - ${participant.alias}`}
                  style={{ "--player-color": participant.color } as CSSProperties}
                >
                  {participant.imagePath ? (
                    <img src={participant.imagePath} alt="" loading="lazy" decoding="async" />
                  ) : (
                    <span>{participant.initials}</span>
                  )}
                  <span className="character-card__overlay">{participant.name}</span>
                  {isSelected && <span className="character-card__tag">Selected</span>}
                  {isConfirmed && <span className="character-card__check">✓</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .arcade-character-select {
          width: 100%;
          padding: clamp(0.5rem, 2vw, 1.5rem) clamp(1rem, 3vw, 2rem) clamp(1.25rem, 4vw, 3rem);
          color: white;
        }
        .view-character-select .view-predicciones__inner {
          max-width: 1440px;
          gap: var(--sp-4);
        }
        .arcade-select-layout {
          display: grid;
          grid-template-columns: minmax(390px, 0.85fr) minmax(640px, 1.15fr);
          gap: clamp(1rem, 2.5vw, 2rem);
          align-items: center;
          max-width: 1400px;
          margin: 0 auto;
        }
        .selected-character-panel {
          min-height: 520px;
          border: 2px solid rgba(255, 255, 255, 0.16);
          border-radius: 8px;
          background: rgba(10, 8, 4, 0.72);
          padding: clamp(1rem, 3vw, 2rem);
          position: relative;
          overflow: hidden;
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.05), 0 18px 42px rgba(0, 0, 0, 0.42);
        }
        .selected-character-content {
          display: grid;
          grid-template-columns: minmax(180px, 0.95fr) minmax(0, 1fr);
          gap: clamp(1rem, 3vw, 2rem);
          align-items: center;
          animation: characterReveal 360ms ease both;
        }
        .selected-character-art {
          min-height: 360px;
          display: grid;
          place-items: end center;
          background: transparent;
        }
        .selected-character-image {
          width: min(100%, 340px);
          max-height: 440px;
          object-fit: contain;
          filter: drop-shadow(0 28px 34px rgba(0, 0, 0, 0.55));
        }
        .selected-character-placeholder,
        .selected-character-question {
          width: 160px;
          height: 160px;
          display: grid;
          place-items: center;
          font-family: var(--font-display);
          font-size: 4rem;
          color: #111827;
          background: var(--player-color, #facc15);
          border-radius: 8px;
        }
        .selected-character-info {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }
        .selected-character-team {
          margin: 0;
          font-family: var(--font-mono);
          font-size: 0.74rem;
          opacity: 0.75;
          text-transform: uppercase;
          letter-spacing: 0.12em;
        }
        .selected-character-name {
          margin: 0;
          font-family: var(--font-display);
          font-size: clamp(2.25rem, 5vw, 4.6rem);
          line-height: 0.88;
          text-transform: uppercase;
          color: var(--accent);
        }
        .selected-character-description,
        .selected-character-confirmed {
          margin: 0;
          color: rgba(255, 248, 231, 0.74);
          line-height: 1.45;
        }
        .selected-character-confirmed {
          color: #6ee7b7;
          font-weight: 800;
        }
        .selected-character-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.5rem;
        }
        .selected-character-stats span {
          padding: 0.65rem;
          border: 1px solid rgba(255, 209, 102, 0.22);
          border-radius: 8px;
          background: rgba(0, 0, 0, 0.28);
          font-family: var(--font-mono);
          font-size: 0.68rem;
          text-align: center;
        }
        .selected-character-stats strong {
          display: block;
          color: var(--accent);
          font-size: 1.05rem;
        }
        .selected-character-empty {
          min-height: 420px;
          display: grid;
          place-items: center;
          align-content: center;
          gap: 0.8rem;
          text-align: center;
          color: rgba(255, 248, 231, 0.7);
        }
        .selected-character-empty h3 {
          margin: 0;
          font-family: var(--font-display);
          font-size: clamp(1.7rem, 4vw, 3rem);
          text-transform: uppercase;
          color: var(--accent);
        }
        .selected-character-empty p { margin: 0; }
        .selected-character-actions {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.75rem;
          margin-top: 1rem;
        }
        .confirm-character-button,
        .continue-character-button {
          width: 100%;
          border: none;
          border-radius: 8px;
          padding: 1rem 1.25rem;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          cursor: pointer;
          transition: transform 180ms ease, filter 180ms ease, opacity 180ms ease;
        }
        .confirm-character-button {
          background: linear-gradient(90deg, #facc15, #fb7185);
          color: #111827;
        }
        .continue-character-button {
          background: rgba(34, 211, 238, 0.18);
          border: 1px solid rgba(34, 211, 238, 0.44);
          color: #e0faff;
        }
        .confirm-character-button:hover,
        .continue-character-button:hover {
          transform: translateY(-2px);
          filter: brightness(1.08);
        }
        .confirm-character-button:disabled {
          opacity: 0.45;
          cursor: not-allowed;
          transform: none;
        }
        .character-grid-panel {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .character-grid {
          width: min(100%, 760px);
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
          padding: 1.1rem;
          border: 2px solid rgba(255, 255, 255, 0.16);
          border-radius: 8px;
          background: rgba(7, 9, 13, 0.58);
        }
        .character-card {
          aspect-ratio: 1 / 1;
          border: 2px solid rgba(255, 255, 255, 0.16);
          border-radius: 8px;
          overflow: hidden;
          background: #111827;
          cursor: pointer;
          transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease, opacity 180ms ease;
          position: relative;
          padding: 0;
        }
        .character-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
          filter: saturate(1.08) contrast(1.04);
        }
        .character-card:hover {
          transform: scale(1.06);
          border-color: var(--player-color, #facc15);
          box-shadow: 0 0 22px color-mix(in srgb, var(--player-color, #facc15) 54%, transparent);
          z-index: 2;
        }
        .character-card.is-selected {
          border-color: #22d3ee;
          box-shadow: 0 0 26px rgba(34, 211, 238, 0.65);
        }
        .character-card.is-confirmed {
          border-color: #22c55e;
          box-shadow: 0 0 26px rgba(34, 197, 94, 0.65);
        }
        .character-card__overlay {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 0.45rem 0.35rem;
          background: linear-gradient(180deg, transparent, rgba(0, 0, 0, 0.82));
          color: white;
          font-family: var(--font-display);
          font-size: clamp(0.72rem, 1.6vw, 0.95rem);
          line-height: 1;
          text-transform: uppercase;
        }
        .character-card__tag,
        .character-card__check {
          position: absolute;
          top: 6px;
          right: 6px;
          padding: 0.24rem 0.38rem;
          border-radius: 6px;
          background: #22d3ee;
          color: #04111f;
          font-family: var(--font-mono);
          font-size: 0.55rem;
          font-weight: 900;
          text-transform: uppercase;
        }
        .character-card__check {
          left: 6px;
          right: auto;
          background: #22c55e;
        }
        @keyframes characterReveal {
          from { opacity: 0; transform: translateX(-24px) scale(0.96); }
          to { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes confirmedFlash {
          50% { box-shadow: 0 0 48px rgba(34, 197, 94, 0.55); }
        }
        .confirmed-flash { animation: confirmedFlash 420ms ease both; }
        @media (max-width: 1180px) {
          .arcade-select-layout {
            grid-template-columns: 1fr;
            max-width: 760px;
          }
          .selected-character-panel {
            min-height: auto;
          }
          .character-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        @media (max-width: 560px) {
          .arcade-character-select {
            padding: 0.75rem;
          }
          .selected-character-content {
            grid-template-columns: 1fr;
          }
          .selected-character-art {
            min-height: 280px;
          }
          .selected-character-name {
            font-size: 2.4rem;
          }
          .selected-character-image {
            max-height: 300px;
          }
          .character-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 0.65rem;
            padding: 0.7rem;
          }
        }
        @media (max-width: 390px) {
          .character-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
