/**
 * Lab 9: Error Handling Middleware
 * CSC4035 Web Programming and Technologies
 *
 * Centralized error handling for the API.
 */

/**
 * 404 Not Found handler
 * Catches requests to undefined routes
 */
function notFound(req, res, next) {
    res.status(404).json({
        success: false,
        error: 'Not found',
        path: req.originalUrl
    });
}

/**
 * Global error handler
 * Catches all errors thrown in the application
 *
 * In development: returns full error details
 * In production: returns generic error message
 */
function errorHandler(err, req, res, next) {
    // Log error for debugging
    console.error('Error:', err.message);
    console.error('Stack:', err.stack);

    // Determine status code
    const statusCode = err.statusCode || 500;

    // Build error response
    const response = {
        success: false,
        error: process.env.NODE_ENV === 'production'
            ? 'Internal server error'
            : err.message
    };

    // Include stack trace in development
    if (process.env.NODE_ENV !== 'production') {
        response.stack = err.stack;
    }

    res.status(statusCode).json(response);
}

/**
 * Create a custom error with status code
 * @param {string} message - Error message
 * @param {number} statusCode - HTTP status code
 * @returns {Error} Custom error object
 */
function createError(message, statusCode) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

module.exports = {
    notFound,
    errorHandler,
    createError
};
