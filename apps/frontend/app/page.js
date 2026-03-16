export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <p className="text-slate-400">Batch-ready pipeline for prompt → music → visual → render.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card"><p className="text-sm text-slate-400">Prompt presets</p><p className="mt-1 text-2xl font-bold">20+</p></div>
        <div className="card"><p className="text-sm text-slate-400">Batch rendering</p><p className="mt-1 text-2xl font-bold">1h / 3h / 8h</p></div>
        <div className="card"><p className="text-sm text-slate-400">Upload prep</p><p className="mt-1 text-2xl font-bold">YouTube metadata</p></div>
      </div>
    </div>
  );
}
