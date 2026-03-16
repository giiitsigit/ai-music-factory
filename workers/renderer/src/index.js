import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import dotenv from 'dotenv';
import { Worker } from 'bullmq';
import IORedis from 'ioredis';
import pg from 'pg';

dotenv.config();

const execFileAsync = promisify(execFile);
const connection = new IORedis(process.env.REDIS_URL, { maxRetriesPerRequest: null });
const { Pool } = pg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const outputDir = process.env.OUTPUT_DIR || './output';

async function updateVideo(id, status, videoUrl = null) {
  await pool.query('UPDATE videos SET status = $2, video_url = $3 WHERE id = $1', [id, status, videoUrl]);
}

async function renderWithFfmpeg({ videoId, audioUrl, visualUrl, duration }) {
  await fs.mkdir(outputDir, { recursive: true });

  const outputPath = path.join(outputDir, `video-${videoId}.mp4`);

  const ffmpegArgs = [
    '-y',
    '-stream_loop',
    '-1',
    '-i',
    visualUrl,
    '-i',
    audioUrl,
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-tune',
    'stillimage',
    '-c:a',
    'aac',
    '-b:a',
    '192k',
    '-pix_fmt',
    'yuv420p',
    '-shortest',
    '-t',
    String(duration),
    outputPath
  ];

  await execFileAsync('ffmpeg', ffmpegArgs);

  return outputPath;
}

const worker = new Worker(
  'render-video',
  async (job) => {
    const { videoId, audioUrl, visualUrl, duration } = job.data;

    await updateVideo(videoId, 'rendering');

    try {
      const outputPath = await renderWithFfmpeg({ videoId, audioUrl, visualUrl, duration });
      await updateVideo(videoId, 'ready', outputPath);
      return { outputPath };
    } catch (error) {
      await updateVideo(videoId, 'failed');
      throw error;
    }
  },
  { connection }
);

worker.on('completed', (job) => {
  // eslint-disable-next-line no-console
  console.log(`Render completed for job ${job.id}`);
});

worker.on('failed', (job, err) => {
  // eslint-disable-next-line no-console
  console.error(`Render failed for job ${job?.id}: ${err.message}`);
});
