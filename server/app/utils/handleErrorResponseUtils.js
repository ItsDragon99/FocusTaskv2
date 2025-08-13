const { ErrorResponse } = require('../responses/ErrorResponse');

exports.handleErrorResponse = (err) => {
    if (err instanceof ErrorResponse) return err;

    if (err.status === 404 || err.message?.toLowerCase().includes('not found')) {
        return new ErrorResponse(err.message || 'Route not found', 404, 'NOT_FOUND');
    }

    if (err.status === 401) {
        return new ErrorResponse(err.message || 'Unauthorized', 401, 'UNAUTHORIZED');
    }

    if (err.status === 403) {
        return new ErrorResponse(err.message || 'Forbidden', 403, 'FORBIDDEN');
    }

    if (err.status === 400) {
        return new ErrorResponse(err.message || 'Invalid request', 400, 'BAD_REQUEST');
    }

    if (err.name === 'ValidationError') {
        const details = Object.fromEntries(
            Object.entries(err.errors).map(([k, v]) => [k, v.message])
        );
        return new ErrorResponse('Invalid data', 400, 'VALIDATION_ERROR', details);
    }

    if (err.name === 'CastError') {
        return new ErrorResponse(
            `Invalid value for field "${err.path}"`,
            400,
            'CAST_ERROR',
            { value: err.value }
        );
    }

    if (err.code === 11000) {
        // Bulk writes (insertMany) don't include keyValue
        const keyValue = err.keyValue ?? {};
        const fields = Object.entries(keyValue);
        const message = fields.length
            ? fields
                .map(([field, value]) =>
                    `${field.charAt(0).toLocaleUpperCase()}${field.slice(1)} "${value}" already exists`
                )
                .join(', ') + '. Please use different values.'
            : 'Duplicate value. Please use different values.';
        return new ErrorResponse(message, 409, 'DUPLICATE_KEY', keyValue);
    }


    if (err.name === 'DocumentNotFoundError') {
        return new ErrorResponse('Resource not found', 404, 'NOT_FOUND');
    }

    if (err.name === 'MongooseServerSelectionError') {
        return new ErrorResponse('Database unavailable', 503, 'DB_CONNECTION');
    }

    if (err.isAxiosError) {
        return new ErrorResponse(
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
        return new ErrorResponse('Connection refused', 503, 'NETWORK_ERROR');
    }

    return new ErrorResponse(
        err.message || 'Internal server error',
        500,
        'INTERNAL_ERROR',
        process.env.NODE_ENV === 'development' ? { stack: err.stack } : null
    );
}
