// ══════════════════════════════════════════════════════
// COMPONENT: TaskCard
// PURPOSE: Displays one task row with visual status, a toggle
// button, and a delete button. It does not own the task array.
// TYPE: Client Component — buttons use onClick event handlers.
// PROPS: id, title, done, onToggle(id), onDelete(id)
// ══════════════════════════════════════════════════════
"use client";

export default function TaskCard({ id, title, done, onToggle, onDelete }) {
  // Derived value: the status label is based on done. It is not state because
  // it should always match the current done prop exactly.
  const statusText = done ? "Done" : "Active";

  // Derived value: the classes change based on done so completed tasks look
  // visually different, which is one of the required features.
  const titleClass = done
    ? "text-slate-500 line-through decoration-cyan-300/70"
    : "text-white";

  return (
    <article className="grid gap-4 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
      <div>
        <div className="mb-2 flex items-center gap-2">
          {/* Conditional render through className: the badge color changes when
              done changes, giving the user a quick visual status cue. */}
          <span
            className={`rounded-full px-3 py-1 text-xs font-black uppercase tracking-wide ${
              done
                ? "bg-emerald-300/15 text-emerald-200"
                : "bg-amber-300/15 text-amber-200"
            }`}
          >
            {statusText}
          </span>
        </div>
        <p className={`text-lg font-semibold ${titleClass}`}>{title}</p>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onToggle(id)}
          className="rounded-xl bg-slate-800 px-4 py-2 text-sm font-bold text-slate-100 transition hover:bg-slate-700"
        >
          {done ? "Undo" : "Complete"}
        </button>
        <button
          type="button"
          onClick={() => onDelete(id)}
          className="rounded-xl bg-rose-500/15 px-4 py-2 text-sm font-bold text-rose-200 transition hover:bg-rose-500/25"
        >
          Delete
        </button>
      </div>
    </article>
  );
}
