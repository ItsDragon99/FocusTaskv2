export class CustomError extends Error {
    constructor(message, code = 500, meta) {
        super(message);
        this.name = 'CustomError';
        this.code = code;
        this.meta = meta;
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}
