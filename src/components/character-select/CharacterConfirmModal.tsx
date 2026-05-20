interface Props {
  open: boolean;
  characterName: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function CharacterConfirmModal({ open, characterName, onCancel, onConfirm }: Props) {
  if (!open) return null;
  return (
    <div className="ccm-backdrop" onClick={onCancel}>
      <div className="ccm-card" onClick={(e) => e.stopPropagation()}>
        <h3 className="ccm-title">¿Confirmas {characterName}?</h3>
        <p className="ccm-text">
          Podrás cambiar de personaje hasta que confirmes tus predicciones.
        </p>
        <div className="ccm-actions">
          <button className="ccm-btn ccm-btn--ghost" onClick={onCancel}>Cancelar</button>
          <button className="ccm-btn ccm-btn--primary" onClick={onConfirm}>Confirmar</button>
        </div>
        <style>{`
          .ccm-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; z-index: var(--z-modal); }
          .ccm-card { background: #1a0a02; border: 2px solid #ffd166; border-radius: var(--r-lg); padding: var(--sp-6); max-width: 420px; }
          .ccm-title { font-family: var(--font-display); color: #ffd166; letter-spacing: var(--ls-wide); margin-bottom: var(--sp-3); }
          .ccm-text { color: rgba(255,248,231,0.78); margin-bottom: var(--sp-4); }
          .ccm-actions { display: flex; justify-content: flex-end; gap: var(--sp-3); }
          .ccm-btn { padding: var(--sp-2) var(--sp-4); border-radius: var(--r-pill); font-family: var(--font-display); letter-spacing: var(--ls-wide); cursor: pointer; }
          .ccm-btn--ghost { background: transparent; color: var(--c-fg); border: 1.5px solid rgba(255,255,255,0.3); }
          .ccm-btn--primary { background: #ffd166; color: #1a0a02; border: none; }
        `}</style>
      </div>
    </div>
  );
}
