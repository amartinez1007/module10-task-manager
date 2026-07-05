// ══════════════════════════════════════════════════════
// COMPONENT: Home Page
// PURPOSE: Renders the main page shell and places the TaskBoard
// component on the page. This file does not manage task data.
// TYPE: Server Component — no useState, useEffect, or browser events
// are needed here, so it can stay as a default Server Component.
// PROPS: None
// ══════════════════════════════════════════════════════
import TaskBoard from "../components/TaskBoard";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-5xl">
        <div className="mb-8 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-black/30">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
            Module 10 Workshop Project
          </p>
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            FocusFlow Task Manager
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
            A dark productivity dashboard for adding, filtering, completing,
            deleting, and saving tasks in the browser.
          </p>
        </div>

        <TaskBoard />
      </section>
    </main>
  );
}
