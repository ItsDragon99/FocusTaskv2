const { handleErrorResponse } = require('./handleErrorResponseUtils');
const { handleSuccessResponse } = require('./handleSuccessResponseUtils');
const { ErrorResponse } = require('../responses/ErrorResponse')

const tryCatchHttpUtil = async (fn, res, next, meta = {}) => {
    try {
        const data = await fn();
        const status = chooseStatus(data, meta);
        return handleSuccessResponse(res, { data, status, meta });
    } catch (err) {
        const error = handleErrorResponse(err);
        return next(error);
    }
};

const tryCatchRawUtil = async (fn) => {
    try {
        const data = await fn();
        return [null, data];
    } catch (err) {
        const error = handleErrorResponse(err);
        return [error, null];
    }
};

const chooseStatus = (data, meta = {}) => {
    const {
        method = 'GET',
        created = false,
        isAsync = false,
        entity = 'resource'
    } = meta;

    const isEmpty =
        data == null ||
        (Array.isArray(data) && data.length === 0) ||
        (typeof data === 'object' && !Array.isArray(data) && Object.keys(data).length === 0);

    if (isEmpty) {
        if (['PUT', 'PATCH', 'DELETE'].includes(method) || method.startsWith('GET/')) {
            throw new ErrorResponse(`${entity} not found`, 404, 'NOT_FOUND');
        }
    } else if (['PUT', 'PATCH', 'DELETE'].includes(method)) {
        return 204;
    }
    if (isAsync) return 202;
    if (created) return 201;
    return 200;
};

module.exports = { tryCatchHttpUtil, tryCatchRawUtil };
