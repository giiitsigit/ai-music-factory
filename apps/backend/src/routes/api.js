import { Router } from 'express';
import { z } from 'zod';
import { createProject } from '../modules/projects/projectRepo.js';
import { savePrompt } from '../modules/prompts/promptRepo.js';
import { generateMusicTrack } from '../services/musicService.js';
import { saveTrack } from '../modules/music/musicRepo.js';
import { generateVisual } from '../services/visualService.js';
import { createVideo } from '../modules/video/videoRepo.js';
import { renderQueue } from '../queue/renderQueue.js';
import {
  buildLyricPrompt,
  buildMusicPrompt,
  buildVisualPrompt,
  buildYouTubeMetadata
} from '../services/promptService.js';

const router = Router();

const promptInputSchema = z.object({
  projectId: z.number().int().positive(),
  niche: z.string().min(2),
  mood: z.string().min(2),
  instruments: z.array(z.string().min(1)).min(1),
  tempo: z.number().int().min(40).max(220),
  duration: z.number().int().min(30),
  vocalType: z.enum(['vocal', 'instrumental'])
});

router.post('/projects', async (req, res, next) => {
  try {
    const schema = z.object({ userId: z.number().int().positive(), niche: z.string().min(2) });
    const input = schema.parse(req.body);
    const project = await createProject(input);
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
});

router.post('/prompts/generate', async (req, res, next) => {
  try {
    const input = promptInputSchema.parse(req.body);

    const musicPrompt = buildMusicPrompt(input);
    const lyricPrompt = buildLyricPrompt(input);
    const visualPrompt = buildVisualPrompt(input);
    const youtubeMetadata = buildYouTubeMetadata(input);

    await Promise.all([
      savePrompt({ projectId: input.projectId, promptType: 'music', content: musicPrompt }),
      savePrompt({ projectId: input.projectId, promptType: 'visual', content: visualPrompt }),
      savePrompt({
        projectId: input.projectId,
        promptType: 'metadata',
        content: JSON.stringify(youtubeMetadata)
      }),
      lyricPrompt
        ? savePrompt({ projectId: input.projectId, promptType: 'lyrics', content: lyricPrompt })
        : Promise.resolve()
    ]);

    res.json({ musicPrompt, lyricPrompt, visualPrompt, youtubeMetadata });
  } catch (error) {
    next(error);
  }
});

router.post('/music/generate', async (req, res, next) => {
  try {
    const schema = z.object({ projectId: z.number().int().positive(), prompt: z.string().min(20), duration: z.number().int().min(30) });
    const input = schema.parse(req.body);

    const generated = await generateMusicTrack({ prompt: input.prompt, duration: input.duration });
    const track = await saveTrack({
      projectId: input.projectId,
      audioUrl: generated.audioUrl,
      duration: generated.duration
    });

    res.status(201).json({ ...track, provider: generated.provider });
  } catch (error) {
    next(error);
  }
});

router.post('/visual/generate', async (req, res, next) => {
  try {
    const schema = z.object({ projectId: z.number().int().positive(), prompt: z.string().min(10) });
    const input = schema.parse(req.body);

    const visual = await generateVisual({ prompt: input.prompt });
    await savePrompt({ projectId: input.projectId, promptType: 'visual_asset', content: visual.visualUrl });

    res.status(201).json(visual);
  } catch (error) {
    next(error);
  }
});

router.post('/video/render', async (req, res, next) => {
  try {
    const schema = z.object({
      projectId: z.number().int().positive(),
      audioUrl: z.string().url(),
      visualUrl: z.string().url(),
      duration: z.number().int().min(3600)
    });
    const input = schema.parse(req.body);

    const video = await createVideo({ projectId: input.projectId, duration: input.duration, status: 'queued' });

    await renderQueue.add('render', {
      videoId: video.id,
      projectId: input.projectId,
      audioUrl: input.audioUrl,
      visualUrl: input.visualUrl,
      duration: input.duration
    });

    res.status(202).json(video);
  } catch (error) {
    next(error);
  }
});


router.post('/batch/run', async (req, res, next) => {
  try {
    const schema = z.object({
      projectId: z.number().int().positive(),
      items: z.array(z.object({
        prompt: z.string().min(20),
        duration: z.number().int().min(30),
        visualPrompt: z.string().min(10),
        renderDuration: z.number().int().min(3600)
      })).min(1).max(50)
    });

    const input = schema.parse(req.body);

    const results = [];
    for (const item of input.items) {
      const trackGenerated = await generateMusicTrack({ prompt: item.prompt, duration: item.duration });
      const track = await saveTrack({ projectId: input.projectId, audioUrl: trackGenerated.audioUrl, duration: trackGenerated.duration });
      const visual = await generateVisual({ prompt: item.visualPrompt });
      const video = await createVideo({ projectId: input.projectId, duration: item.renderDuration, status: 'queued' });
      await renderQueue.add('render', {
        videoId: video.id,
        projectId: input.projectId,
        audioUrl: track.audio_url,
        visualUrl: visual.visualUrl,
        duration: item.renderDuration
      });
      results.push({ track, visual, video });
    }

    res.status(202).json({ queued: results.length, results });
  } catch (error) {
    next(error);
  }
});

export default router;
