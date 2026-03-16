export function buildMusicPrompt(input) {
  const lyricHint = input.vocalType === 'vocal' ? 'Include emotional lyrical hooks and memorable chorus phrasing.' : 'Instrumental only with no vocal textures.';

  return `Create ${input.niche} music with a ${input.mood} emotional profile.
Instruments: ${input.instruments.join(', ')}.
Tempo: ${input.tempo} BPM.
Duration: ${input.duration} seconds.
Structure: atmospheric intro -> development -> polished loop-ready ending.
Use case: YouTube background music automation channel.
Requirements: ${lyricHint}, studio quality mix, mastering-ready loudness.`;
}

export function buildLyricPrompt(input) {
  if (input.vocalType !== 'vocal') return null;

  return `Write concise lyrics for ${input.niche} music.
Mood: ${input.mood}.
Theme: productivity and focus with cinematic language.
Avoid explicit content and keep lines singable in 4/4 timing.`;
}

export function buildVisualPrompt(input) {
  return `High-quality looping visual for ${input.niche} background music, mood: ${input.mood}, instruments reflected through atmosphere (${input.instruments.join(', ')}), cinematic lighting, subtle motion, 4k composition, YouTube-safe.`;
}

export function buildYouTubeMetadata(input) {
  const title = `${capitalize(input.mood)} ${capitalize(input.niche)} Music • ${input.duration / 60} Min ${input.vocalType === 'vocal' ? 'Vocal' : 'Instrumental'} Mix`;
  const description = `Generated with MusicFactory AI for ${input.niche} listeners.
Mood: ${input.mood}
Tempo: ${input.tempo} BPM
Instruments: ${input.instruments.join(', ')}
Perfect for focus, studying, and background ambiance.`;
  const tags = [input.niche, input.mood, input.vocalType, 'ai music', 'youtube automation', 'background music'];

  return { title, description, tags };
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
