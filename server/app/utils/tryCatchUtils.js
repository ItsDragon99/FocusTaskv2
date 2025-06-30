const { handleErrorResponse } = require('./handleErrorResponseUtils');
const { handleSuccessResponse } = require('./handleSuccessResponseUtils');

const tryCatchHttpUtil = async (fn, res, next, meta) => {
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
    const { method = 'GET', created = false, isAsync = false } = meta;

    const isEmpty = (
        data === null ||
        data === undefined ||
        (Array.isArray(data) && data.length === 0) ||
        (typeof data === 'object' && !Array.isArray(data) && Object.keys(data).length === 0)
    );

    if (isAsync) return 202;
    if (created) return 201;
    if (isEmpty) return 204;
    if (method === 'GET') return 204;
    if (method === 'DELETE') return 204;
    if (method === 'PUT' || method === 'PATCH') return 204;

    return 200;
};



module.exports = { tryCatchHttpUtil, tryCatchRawUtil };
