import express from 'express';
import cors from 'cors';
import { authenticateToken } from './middleware/auth.js';
import { requestLogger } from './middleware/logger.js';
import { errorHandler } from './middleware/errorHandler.js';
import entriesRouter from './routes/entries.js';
import healthRouter from './routes/health.js';

const app = express();
const PORT = process.env.BACKEND_PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(requestLogger);

// Health check (no auth required)
app.use('/api/health', healthRouter);

// Protected routes
app.use('/api/entries', authenticateToken, entriesRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: `Route ${req.method} ${req.path} not found`
  });
});

// Error handler
app.use(errorHandler);

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(JSON.stringify({
    type: 'server_start',
    port: PORT,
    env: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString()
  }));
});

export default app;
