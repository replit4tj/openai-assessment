/**
 * Global error handler middleware
 */
export function errorHandler(err, req, res, next) {
  console.error('Error:', {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method
  });

  // OpenAI API errors
  if (err.message?.includes('OpenAI API error')) {
    return res.status(502).json({
      error: 'External service error',
      message: 'Failed to communicate with OpenAI API',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }

  // Validation errors
  if (err.status === 400) {
    return res.status(400).json({
      error: 'Validation error',
      message: err.message
    });
  }

  // Default server error
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'An unexpected error occurred'
  });
}
