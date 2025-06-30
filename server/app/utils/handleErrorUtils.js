const { AppError } = require('../errors/Error');

exports.handleError = (err) => {
    if (err instanceof AppError) return err;

    if (err.status === 404 || err.message?.toLowerCase().includes('not found')) {
        return new AppError(err.message || 'Route not found', 404, 'NOT_FOUND');
    }

    if (err.status === 401) {
        return new AppError(err.message || 'Unauthorized', 401, 'UNAUTHORIZED');
    }

    if (err.status === 403) {
        return new AppError(err.message || 'Forbidden', 403, 'FORBIDDEN');
    }

    if (err.status === 400) {
        return new AppError(err.message || 'Invalid request', 400, 'BAD_REQUEST');
    }

    if (err.name === 'ValidationError') {
        const details = Object.fromEntries(
            Object.entries(err.errors).map(([k, v]) => [k, v.message])
        );
        return new AppError('Invalid data', 400, 'VALIDATION_ERROR', details);
    }

    if (err.name === 'CastError') {
        return new AppError(
            `Invalid value for field "${err.path}"`,
            400,
            'CAST_ERROR',
            { value: err.value }
        );
    }

    if (err.code === 11000) {
        return new AppError(
            'A record with that value already exists',
            409,
            'DUPLICATE_KEY',
            err.keyValue
        );
    }

    if (err.name === 'DocumentNotFoundError') {
        return new AppError('Resource not found', 404, 'NOT_FOUND');
    }

    if (err.name === 'MongooseServerSelectionError') {
        return new AppError('Database unavailable', 503, 'DB_CONNECTION');
    }

    if (err.isAxiosError) {
        return new AppError(
            err.response?.data?.message || 'External error',
            err.response?.status || 502,
            'API_ERROR',
            {
                method: err.config?.method,
                url: err.config?.url,
                data: err.response?.data,
            }
        );
    }

    if (err.message?.includes('ECONNREFUSED')) {
        return new AppError('Connection refused', 503, 'NETWORK_ERROR');
    }

    return new AppError(
        err.message || 'Internal server error',
        500,
        'INTERNAL_ERROR',
        process.env.NODE_ENV === 'development' ? { stack: err.stack } : null
    );
}
