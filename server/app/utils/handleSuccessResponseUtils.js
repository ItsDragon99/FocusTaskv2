const { SuccessResponse } = require('../responses/SucessResponse');

const handleSuccessResponse = (res,
    { data = {}, message = 'Successful API call', status = 200, meta = null }
) => {
    const successResponse = new SuccessResponse(data, message, status, meta);
    return res.status(successResponse.status).json({
        status: successResponse.status,
        message: `${successResponse.message}${meta ? ` for ${meta.entity}` : ''}`,
        data: successResponse.data,
        meta: successResponse.meta,
    });
};

module.exports = { handleSuccessResponse };
