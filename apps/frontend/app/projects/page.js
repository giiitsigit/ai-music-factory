'use client';

import { useState } from 'react';
import { post } from '../../lib/api';

export default function ProjectsPage() {
  const [niche, setNiche] = useState('lofi focus');
  const [created, setCreated] = useState(null);

  async function onCreate(event) {
    event.preventDefault();
    const project = await post('/api/projects', { userId: 1, niche });
    setCreated(project);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Projects</h2>
      <form onSubmit={onCreate} className="card space-y-3">
        <label className="block text-sm">Niche</label>
        <input className="input" value={niche} onChange={(e) => setNiche(e.target.value)} />
        <button className="button" type="submit">Create project</button>
      </form>
      {created && <pre className="card text-xs">{JSON.stringify(created, null, 2)}</pre>}
    </div>
  );
}
