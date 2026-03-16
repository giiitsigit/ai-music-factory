import crypto from 'node:crypto';

export async function generateVisual({ prompt }) {
  const id = crypto.randomUUID();

  return {
    provider: 'mock-visual-provider',
    visualUrl: `https://cdn.musicfactory.local/visuals/${id}.mp4`,
    prompt
  };
}
