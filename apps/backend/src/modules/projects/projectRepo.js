import { query } from '../../db/query.js';

export async function createProject({ userId, niche }) {
  const rows = await query(
    `INSERT INTO projects (user_id, niche) VALUES ($1, $2) RETURNING id, user_id, niche, created_at`,
    [userId, niche]
  );

  return rows[0];
}
