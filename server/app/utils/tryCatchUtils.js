const { handleErrorResponse } = require('./handleErrorUtils');
const { handleSuccessResponse } = require('./handleSuccessResponseUtils');

const tryCatchHttpUtil = async (fn, res, next, meta) => {
    try {
        const data = await fn();
        var status = (data != null || data != undefined) ? 200 : 201;
        var message = status === 200 ? 'Successful API call' : 'No data found';
        return handleSuccessResponse(res, data, message, status, meta);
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

module.exports = { tryCatchHttpUtil, tryCatchRawUtil };
