import { Queue } from 'bullmq';
import IORedis from 'ioredis';
import { env } from '../config/env.js';

const connection = new IORedis(env.redisUrl, { maxRetriesPerRequest: null });

export const renderQueue = new Queue('render-video', { connection });
