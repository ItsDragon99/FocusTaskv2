exports.errorMiddleware = (err, req, res, next) => {
    res.status(err.status || 500).json({
        error: {
            type: err.type || 'INTERNAL_ERROR',
            message: err.message,
            meta: err.meta || null
        }
    });
}
