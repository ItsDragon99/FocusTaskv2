/**
 * Express error-handling middleware.
 * @function errorMiddleware
 * @param {Error} err - The error object containing error details.
 * @param {Request} req - Express request object.
 * @param {Response} res - Express response object.
 * @param {Function} next - Express next middleware function.
 * @desc Handles errors and sends a JSON response with error details.
 * @returns {Object} 500 - Internal server error response with error details.
 * @returns {Object} [status] - Custom error status and details if provided.
 */
exports.errorMiddleware = (err, req, res, next) => {
    res.status(err.status || 500).json({
        error: {
            type: err.type || 'INTERNAL_ERROR',
            message: err.message,
            meta: err.meta || null
        }
    });
}
