import { ZodError } from 'zod';

export function notFoundHandler(req, _res, next) {
  const error = new Error(`Route ${req.method} ${req.originalUrl} was not found.`);
  error.statusCode = 404;
  error.code = 'NOT_FOUND';
  next(error);
}

export function errorHandler(error, _req, res, _next) {
  if (error instanceof ZodError) {
    return res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Please correct the highlighted fields.', details: error.flatten() } });
  }
  if (error?.code === 11000) {
    return res.status(409).json({ success: false, error: { code: 'DUPLICATE_RESOURCE', message: 'That record already exists.' } });
  }
  if (error?.name === 'CastError') {
    return res.status(400).json({ success: false, error: { code: 'INVALID_ID', message: 'The supplied identifier is invalid.' } });
  }
  const status = error.statusCode || 500;
  if (status >= 500) console.error(error);
  return res.status(status).json({ success: false, error: { code: error.code || 'INTERNAL_ERROR', message: status >= 500 ? 'Something went wrong. Please try again.' : error.message, ...(error.details ? { details: error.details } : {}) } });
}
