'use client';

import { useState } from 'react';
import { post } from '../../lib/api';

export default function MusicGeneratorPage() {
  const [result, setResult] = useState(null);

  async function onSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = await post('/api/music/generate', {
      projectId: Number(formData.get('projectId')),
      prompt: formData.get('prompt'),
      duration: Number(formData.get('duration'))
    });

    setResult(data);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Music Generator</h2>
      <form onSubmit={onSubmit} className="card space-y-3">
        <input className="input" name="projectId" defaultValue="1" placeholder="Project ID" />
        <textarea className="input min-h-28" name="prompt" defaultValue="Deep ambient focus music with soft piano and evolving synth pads." />
        <input className="input" name="duration" defaultValue="180" placeholder="Duration in seconds" />
        <button className="button" type="submit">Generate music track</button>
      </form>
      {result && <pre className="card text-xs">{JSON.stringify(result, null, 2)}</pre>}
    </div>
  );
}
