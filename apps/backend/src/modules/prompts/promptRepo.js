import { query } from '../../db/query.js';

export async function savePrompt({ projectId, promptType, content }) {
  const rows = await query(
    `INSERT INTO prompts (project_id, prompt_type, content) VALUES ($1, $2, $3) RETURNING id, project_id, prompt_type, content`,
    [projectId, promptType, content]
  );

  return rows[0];
}
