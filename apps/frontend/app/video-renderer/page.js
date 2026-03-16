'use client';

import { useState } from 'react';
import { post } from '../../lib/api';

export default function VideoRendererPage() {
  const [result, setResult] = useState(null);

  async function onSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = await post('/api/video/render', {
      projectId: Number(formData.get('projectId')),
      audioUrl: formData.get('audioUrl'),
      visualUrl: formData.get('visualUrl'),
      duration: Number(formData.get('duration'))
    });

    setResult(data);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Video Renderer</h2>
      <form onSubmit={onSubmit} className="card space-y-3">
        <input className="input" name="projectId" defaultValue="1" placeholder="Project ID" />
        <input className="input" name="audioUrl" placeholder="Audio URL" defaultValue="https://cdn.musicfactory.local/audio/demo.mp3" />
        <input className="input" name="visualUrl" placeholder="Visual URL" defaultValue="https://cdn.musicfactory.local/visuals/demo.mp4" />
        <select className="input" name="duration" defaultValue="3600">
          <option value="3600">1 hour</option>
          <option value="10800">3 hours</option>
          <option value="28800">8 hours</option>
        </select>
        <button className="button" type="submit">Queue render</button>
      </form>
      {result && <pre className="card text-xs">{JSON.stringify(result, null, 2)}</pre>}
    </div>
  );
}
