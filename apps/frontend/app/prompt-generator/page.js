'use client';

import { useState } from 'react';
import { post } from '../../lib/api';

export default function PromptGeneratorPage() {
  const [result, setResult] = useState(null);

  async function onSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      projectId: Number(formData.get('projectId')),
      niche: formData.get('niche'),
      mood: formData.get('mood'),
      instruments: String(formData.get('instruments')).split(',').map((v) => v.trim()),
      tempo: Number(formData.get('tempo')),
      duration: Number(formData.get('duration')),
      vocalType: formData.get('vocalType')
    };

    const data = await post('/api/prompts/generate', payload);
    setResult(data);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Prompt Generator</h2>
      <form onSubmit={onSubmit} className="card grid gap-3 md:grid-cols-2">
        <input className="input" name="projectId" placeholder="Project ID" defaultValue="1" />
        <input className="input" name="niche" placeholder="Niche" defaultValue="ambient focus" />
        <input className="input" name="mood" placeholder="Mood" defaultValue="calm and productive" />
        <input className="input" name="instruments" placeholder="Instruments" defaultValue="soft piano, synth pads" />
        <input className="input" name="tempo" placeholder="Tempo" defaultValue="70" />
        <input className="input" name="duration" placeholder="Duration (sec)" defaultValue="180" />
        <select className="input md:col-span-2" name="vocalType" defaultValue="instrumental">
          <option value="instrumental">Instrumental</option>
          <option value="vocal">Vocal</option>
        </select>
        <button className="button md:col-span-2" type="submit">Generate prompts</button>
      </form>
      {result && <pre className="card text-xs whitespace-pre-wrap">{JSON.stringify(result, null, 2)}</pre>}
    </div>
  );
}
