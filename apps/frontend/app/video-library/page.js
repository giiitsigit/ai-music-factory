export default function VideoLibraryPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Video Library</h2>
      <div className="card">
        <p className="text-sm text-slate-300">Use PostgreSQL `videos` table as source of truth for rendered outputs.</p>
        <p className="mt-2 text-xs text-slate-400">Status flow: queued → rendering → ready / failed.</p>
      </div>
      <div className="card">
        <h3 className="text-sm font-semibold">YouTube Upload Prep</h3>
        <p className="mt-1 text-xs text-slate-400">Metadata from prompt generation can be copied for manual uploads.</p>
      </div>
    </div>
  );
}
