import { useUIStore } from "@stores/uiStore";

export default function ToastStack() {
  const toasts = useUIStore((s) => s.toasts);
  if (toasts.length === 0) return null;
  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast--${t.kind}`}>
          <span className="toast__icon">
            {t.kind === "success" ? "✓" : t.kind === "warning" ? "⚠" : t.kind === "error" ? "✕" : "ℹ"}
          </span>
          <span>{t.message}</span>
        </div>
      ))}
      <style>{`
        .toast-stack {
          position: fixed;
          bottom: var(--sp-6);
          right: var(--sp-6);
          z-index: var(--z-toast);
          display: flex;
          flex-direction: column;
          gap: var(--sp-2);
        }
        .toast {
          display: flex;
          gap: var(--sp-2);
          padding: var(--sp-3) var(--sp-4);
          background: rgba(20, 23, 28, 0.95);
          border: 1px solid rgba(255,255,255,0.15);
          border-left-width: 4px;
          border-radius: var(--r-md);
          font-family: var(--font-ui);
          font-size: var(--fs-sm);
          color: var(--c-fg);
          box-shadow: 0 12px 36px rgba(0,0,0,0.5);
          animation: toast-in 0.32s var(--ease-out);
        }
        .toast--success { border-left-color: #6ee7b7; }
        .toast--warning { border-left-color: #ffd166; }
        .toast--error { border-left-color: #ff3b3b; }
        .toast--info { border-left-color: #00e5ff; }
        .toast__icon { font-weight: 700; }
        @keyframes toast-in {
          from { transform: translateY(20px) scale(0.9); opacity: 0; }
          to { transform: translateY(0) scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
