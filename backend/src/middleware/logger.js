import { v4 as uuidv4 } from 'uuid';

/**
 * Request logging middleware
 * Adds request ID and logs structured request/response information
 */
export function requestLogger(req, res, next) {
  const requestId = uuidv4();
  req.requestId = requestId;

  const start = Date.now();

  // Log request
  console.log(JSON.stringify({
    type: 'request',
    requestId,
    method: req.method,
    path: req.path,
    timestamp: new Date().toISOString()
  }));

  // Log response
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(JSON.stringify({
      type: 'response',
      requestId,
      method: req.method,
      path: req.path,
      status: res.statusCode,
      duration: `${duration}ms`,
      timestamp: new Date().toISOString()
    }));
  });

  next();
}
