/**
 * Centralized error-handling middleware for Experiment 9 Student REST API.
 */

function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    error: 'Not Found',
    message: `Route ${req.method} ${req.originalUrl} does not exist.`,
  });
}

function errorHandler(err, _req, res, _next) {
  // Invalid MongoDB ObjectId
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      error: 'Invalid ID',
      message: `Invalid identifier format: "${err.value}".`,
    });
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: details.join(' '),
      details,
    });
  }

  // Duplicate unique key (e.g., email already exists)
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || 'field';
    return res.status(409).json({
      success: false,
      error: 'Duplicate Key',
      message: `A student with that ${field} already exists.`,
    });
  }

  // Malformed JSON body
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      error: 'Invalid JSON',
      message: 'Request body contains malformed JSON.',
    });
  }

  console.error('[SERVER ERROR]', err);
  return res.status(500).json({
    success: false,
    error: 'Internal Server Error',
    message: 'An unexpected server error occurred.',
  });
}

module.exports = { notFoundHandler, errorHandler };
