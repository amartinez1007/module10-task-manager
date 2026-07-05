// ══════════════════════════════════════════════════════
// COMPONENT: AddTaskForm
// PURPOSE: Provides a controlled form for typing and submitting
// a new task. It owns only the text currently in the input field,
// not the complete task list.
// TYPE: Client Component — it uses useState and form events.
// PROPS: onAdd(title) — callback owned by TaskBoard that receives
// the cleaned task title after validation passes.
// ══════════════════════════════════════════════════════
"use client";

import { useState } from "react";

export default function AddTaskForm({ onAdd }) {
  // State: title is local because only this form needs to know what the user
  // is typing before submission. The main task list does not need every
  // keystroke, only the final validated task title.
  const [title, setTitle] = useState("");

  function handleSubmit(event) {
    // preventDefault stops the browser's normal form behavior, which would
    // refresh the page and erase React's current in-memory state.
    event.preventDefault();

    const cleanedTitle = title.trim();

    // Conditional logic: blank or all-space tasks are rejected so the list
    // only contains meaningful items.
    if (!cleanedTitle) return;

    // Callback prop: AddTaskForm sends the title upward because TaskBoard owns
    // the tasks array and should be the only component that changes it.
    onAdd(cleanedTitle);

    // Resetting local state clears the input so the user can quickly type the
    // next task without manually deleting the previous text.
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <label className="sr-only" htmlFor="task-title">
        New task title
      </label>
      <input
        id="task-title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Add a task for today..."
        className="min-h-12 flex-1 rounded-2xl border border-slate-700 bg-slate-950 px-4 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20"
      />
      <button
        type="submit"
        className="min-h-12 rounded-2xl bg-cyan-300 px-6 font-black text-slate-950 transition hover:bg-cyan-200"
      >
        Add Task
      </button>
    </form>
  );
}
