// ══════════════════════════════════════════════════════
// COMPONENT: TaskBoard
// PURPOSE: Acts as the brain of the app. It owns the task list,
// the current filter, the localStorage connection, and the handler
// functions that child components use through callback props.
// TYPE: Client Component — this file needs useState, useEffect,
// localStorage, and click/form events, which only work in the browser.
// PROPS: None
// ══════════════════════════════════════════════════════
"use client";

import { useEffect, useState } from "react";
import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";
import TaskStats from "./TaskStats";

export default function TaskBoard() {
  // State: tasks belongs here because several child components need the
  // same task data. Keeping it in TaskBoard lets data flow down as props
  // and lets changes come back up through callback props.
  const [tasks, setTasks] = useState(() => {
    // Next.js can render components on the server first. The server does not
    // have a browser window or localStorage, so this guard prevents a crash
    // before the app reaches the user's browser.
    if (typeof window === "undefined") return [];

    const savedTasks = localStorage.getItem("focusflow-tasks");

    // The saved value is stored as text, so JSON.parse changes it back into
    // an array. If nothing has been saved yet, the app starts with an empty list.
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // State: filter is separate from tasks because it changes for a different
  // reason. A user can switch views without adding, deleting, or editing tasks.
  const [filter, setFilter] = useState("all");

  // Effect: localStorage is an external browser system outside React. This
  // effect syncs React state to localStorage after tasks change. The dependency
  // array is [tasks] because saving only needs to run when the task list changes.
  useEffect(() => {
    localStorage.setItem("focusflow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Derived value: completedCount is calculated from tasks instead of stored
  // in its own state. Storing it separately could cause bugs if the count and
  // the real task list ever became out of sync.
  const completedCount = tasks.filter((task) => task.done).length;

  // Derived value: activeCount also comes from tasks, so React can recalculate
  // it during render. This keeps the stats accurate without extra state updates.
  const activeCount = tasks.length - completedCount;

  // Derived value: visibleTasks depends on both tasks and filter. It is not
  // state because it can always be recreated from existing state during render.
  const visibleTasks =
    filter === "done"
      ? tasks.filter((task) => task.done)
      : filter === "active"
        ? tasks.filter((task) => !task.done)
        : tasks;

  // Callback passed to AddTaskForm: TaskBoard owns the array, so the form
  // should not edit tasks directly. It sends the title up and TaskBoard creates
  // the full task object.
  function handleAddTask(title) {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      done: false,
    };

    // Immutable update: the spread operator creates a new array. React sees
    // the new array reference and re-renders; pushing into the old array would
    // mutate state directly and could fail to update the screen correctly.
    setTasks([...tasks, newTask]);
  }

  // Callback passed to TaskCard through TaskList: each card reports its id,
  // and TaskBoard uses that id to update the correct task.
  function handleToggleTask(id) {
    // Immutable update: map returns a new array. For the matching task, the
    // spread operator copies the existing fields and flips done. Other tasks
    // are returned unchanged so their data is preserved.
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  // Callback passed to TaskCard through TaskList: deleting changes the main
  // task array, so the state update stays in the owner component.
  function handleDeleteTask(id) {
    // Immutable update: filter builds a new array without the selected task.
    // This avoids directly removing an item from the existing state array.
    setTasks(tasks.filter((task) => task.id !== id));
  }

  // Callback passed to TaskStats: clearing completed tasks affects the full
  // list, so TaskBoard handles it instead of the stats component.
  function handleClearCompleted() {
    // Immutable update: filter creates a new list containing only active tasks.
    // Completed tasks are left out, which removes them from the app permanently.
    setTasks(tasks.filter((task) => !task.done));
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <aside className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl shadow-black/20">
        <TaskStats
          total={tasks.length}
          active={activeCount}
          completed={completedCount}
          onClearCompleted={handleClearCompleted}
        />
      </aside>

      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl shadow-black/20 sm:p-6">
        <AddTaskForm onAdd={handleAddTask} />

        <div className="mt-6 flex flex-wrap gap-2">
          {[
            { value: "all", label: "All" },
            { value: "active", label: "Active" },
            { value: "done", label: "Done" },
          ].map((button) => (
            <button
              key={button.value}
              type="button"
              onClick={() => setFilter(button.value)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                filter === button.value
                  ? "bg-cyan-300 text-slate-950"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {button.label}
            </button>
          ))}
        </div>

        <TaskList
          tasks={visibleTasks}
          filter={filter}
          onToggle={handleToggleTask}
          onDelete={handleDeleteTask}
        />
      </div>
    </section>
  );
}
