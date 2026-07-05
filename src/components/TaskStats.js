// ══════════════════════════════════════════════════════
// COMPONENT: TaskStats
// PURPOSE: Displays live task totals and provides one button for
// clearing all completed tasks at once.
// TYPE: Client Component — the clear button uses an onClick event.
// PROPS: total, active, completed, onClearCompleted()
// ══════════════════════════════════════════════════════
"use client";

export default function TaskStats({ total, active, completed, onClearCompleted }) {
  // Derived value: the percentage can always be recalculated from props, so it
  // does not need its own state. The total check prevents division by zero.
  const completionPercent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
          Dashboard
        </p>
        <h2 className="mt-2 text-2xl font-black text-white">Task Stats</h2>
      </div>

      <div className="rounded-3xl bg-slate-950 p-5">
        <p className="text-sm text-slate-400">Completion</p>
        <p className="mt-1 text-4xl font-black text-cyan-300">
          {completionPercent}%
        </p>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-cyan-300 transition-all"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
        <StatBox label="Total" value={total} />
        <StatBox label="Active" value={active} />
        <StatBox label="Done" value={completed} />
      </div>

      {/* Conditional render: the clear button is disabled when there are no
          completed tasks, because clicking it would not change anything. */}
      <button
        type="button"
        onClick={onClearCompleted}
        disabled={completed === 0}
        className="w-full rounded-2xl bg-rose-500/15 px-4 py-3 font-black text-rose-200 transition hover:bg-rose-500/25 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Clear Completed
      </button>
    </div>
  );
}

function StatBox({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 text-center lg:text-left">
      <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-2xl font-black text-white">{value}</p>
    </div>
  );
}
