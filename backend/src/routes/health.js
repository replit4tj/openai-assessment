import express from 'express';
import db from '../db/database.js';

const router = express.Router();

const startTime = Date.now();

/**
 * GET /api/health
 * Health check endpoint
 */
router.get('/', (req, res) => {
  try {
    // Check database connection
    const result = db.prepare('SELECT 1 as ok').get();
    const dbStatus = result?.ok === 1 ? 'healthy' : 'unhealthy';

    const uptime = Date.now() - startTime;

    res.json({
      status: 'ok',
      uptime: `${Math.floor(uptime / 1000)}s`,
      database: dbStatus,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(503).json({
      status: 'error',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

export default router;
