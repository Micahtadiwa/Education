import { Router } from 'express';
import { prisma } from '../config/prisma';

export const healthRouter = Router();

/** Liveness probe — process is up. */
healthRouter.get('/', (_req, res) => {
  res.json({ status: 'ok', uptime: process.uptime(), timestamp: new Date().toISOString() });
});

/** Readiness probe — dependencies (database) are reachable. */
healthRouter.get('/ready', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: 'ready', database: 'up' });
  } catch {
    res.status(503).json({ status: 'not-ready', database: 'down' });
  }
});
