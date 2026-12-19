import { useGame } from "../game/store";

export function ConfirmDialog() {
  const confirm = useGame((s) => s.confirm);
  const resolve = useGame((s) => s.resolveConfirm);
  if (!confirm) return null;
  return (
    <div
      className="confirm-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) resolve(false);
      }}
    >
      <section
        className={`confirm-card ${confirm.danger ? "confirm-danger" : ""}`}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
      >
        <h2 id="confirm-title">{confirm.title}</h2>
        <p>{confirm.body}</p>
        <div className="confirm-actions">
          <button className="btn btn-ghost" onClick={() => resolve(false)}>
            {confirm.cancelLabel}
          </button>
          <button className={`btn ${confirm.danger ? "btn-danger" : "btn-primary"}`} onClick={() => resolve(true)} autoFocus>
            {confirm.confirmLabel}
          </button>
        </div>
      </section>
    </div>
  );
}
