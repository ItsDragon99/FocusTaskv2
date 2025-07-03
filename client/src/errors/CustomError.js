export class CustomError extends Error {
    constructor(message, code = 500) {
        super(message);
        this.name = 'CustomError';
        this.code = code;
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}
