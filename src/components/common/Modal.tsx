import { useEffect } from "react";
import { useUIStore } from "@stores/uiStore";

export default function Modal() {
  const open = useUIStore((s) => s.modalOpen);
  const content = useUIStore((s) => s.modalContent);
  const close = useUIStore((s) => s.closeModal);

  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, close]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={close} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={close} aria-label="Cerrar">
          ×
        </button>
        <div className="modal-content">{content}</div>
      </div>
      <style>{`
        .modal-backdrop {
          position: fixed; inset: 0; z-index: var(--z-modal);
          background: rgba(0,0,0,0.7);
          backdrop-filter: blur(8px);
          display: flex; align-items: center; justify-content: center;
          padding: var(--sp-5);
        }
        .modal-card {
          position: relative;
          max-width: 540px; width: 100%;
          background: rgba(20, 23, 28, 0.95);
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: var(--r-lg);
          padding: var(--sp-6);
          color: var(--c-fg);
        }
        .modal-close {
          position: absolute; top: var(--sp-3); right: var(--sp-3);
          width: 32px; height: 32px;
          font-size: 1.5rem;
          background: rgba(255,255,255,0.06);
          border-radius: 50%;
        }
      `}</style>
    </div>
  );
}
