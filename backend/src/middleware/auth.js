/**
 * Simple authentication middleware for single-user access
 * Checks for X-Access-Token header if ACCESS_TOKEN env var is set
 */
export function authenticateToken(req, res, next) {
  const requiredToken = process.env.ACCESS_TOKEN;

  // If no token is configured, skip authentication
  if (!requiredToken) {
    return next();
  }

  const providedToken = req.headers['x-access-token'];

  if (!providedToken) {
    return res.status(401).json({
      error: 'Authentication required',
      message: 'Missing X-Access-Token header'
    });
  }

  if (providedToken !== requiredToken) {
    return res.status(401).json({
      error: 'Authentication failed',
      message: 'Invalid access token'
    });
  }

  next();
}
