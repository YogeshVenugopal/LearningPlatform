export class ApiError extends Error {
  constructor(statusCode, code, message, details) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

export const notFound = (resource = 'Resource') => new ApiError(404, 'NOT_FOUND', `${resource} was not found.`);
