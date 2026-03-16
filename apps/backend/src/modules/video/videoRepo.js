import { query } from '../../db/query.js';

export async function createVideo({ projectId, duration, status = 'queued' }) {
  const rows = await query(
    `INSERT INTO videos (project_id, duration, status) VALUES ($1, $2, $3) RETURNING id, project_id, duration, status, video_url`,
    [projectId, duration, status]
  );

  return rows[0];
}

export async function markVideoReady({ id, videoUrl }) {
  const rows = await query(
    `UPDATE videos SET status = 'ready', video_url = $2 WHERE id = $1 RETURNING id, project_id, duration, status, video_url`,
    [id, videoUrl]
  );

  return rows[0];
}
