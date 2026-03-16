import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 4000),
  databaseUrl: process.env.DATABASE_URL,
  redisUrl: process.env.REDIS_URL,
  frontendOrigin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000'
};

if (!env.databaseUrl) {
  throw new Error('DATABASE_URL is required');
}

if (!env.redisUrl) {
  throw new Error('REDIS_URL is required');
}
