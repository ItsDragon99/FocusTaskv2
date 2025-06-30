class ErrorResponse extends Error {
    constructor(message, status = 500, type = 'INTERNAL_ERROR', meta = null) {
        super(message);
        this.name = 'ErrorResponse';
        this.status = status;
        this.type = type;
        this.meta = meta;
        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = { ErrorResponse };
