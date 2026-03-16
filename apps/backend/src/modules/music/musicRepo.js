import { query } from '../../db/query.js';

export async function saveTrack({ projectId, audioUrl, duration }) {
  const rows = await query(
    `INSERT INTO tracks (project_id, audio_url, duration) VALUES ($1, $2, $3) RETURNING id, project_id, audio_url, duration`,
    [projectId, audioUrl, duration]
  );

  return rows[0];
}
