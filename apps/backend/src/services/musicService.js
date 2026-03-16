import crypto from 'node:crypto';

export async function generateMusicTrack({ prompt, duration }) {
  const fakeId = crypto.randomUUID();

  return {
    provider: 'mock-music-provider',
    audioUrl: `https://cdn.musicfactory.local/audio/${fakeId}.mp3`,
    prompt,
    duration
  };
}
