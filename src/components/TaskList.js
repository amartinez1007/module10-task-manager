// ══════════════════════════════════════════════════════
// COMPONENT: TaskList
// PURPOSE: Receives the already-filtered task array and renders
// either task cards or an empty-state message.
// TYPE: Client Component — it receives callback props that connect
// user clicks in TaskCard back to TaskBoard.
// PROPS: tasks, filter, onToggle(id), onDelete(id)
// ══════════════════════════════════════════════════════
"use client";

import TaskCard from "./TaskCard";

export default function TaskList({ tasks, filter, onToggle, onDelete }) {
  // Derived value: the message depends on the selected filter. It is not state
  // because it can be recalculated from the filter prop every render.
  const emptyMessage =
    filter === "done"
      ? "No completed tasks yet. Finish one and it will show up here."
      : filter === "active"
        ? "No active tasks. Everything is done or your list is empty."
        : "No tasks yet. Add your first task above.";

  return (
    <div className="mt-6 overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/70">
      {/* Conditional render: when the filtered array is empty, showing a clear
          empty state is more helpful than rendering a blank box. */}
      {tasks.length === 0 ? (
        <div className="p-8 text-center text-slate-400">{emptyMessage}</div>
      ) : (
        <div className="divide-y divide-slate-800">
          {/* Immutable rendering pattern: map creates one TaskCard for each
              item without changing the original tasks array. The key helps
              React track which row belongs to which task between renders. */}
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              id={task.id}
              title={task.title}
              done={task.done}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
