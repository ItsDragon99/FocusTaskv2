import { CustomError } from './CustomError';

export class ValidationError extends CustomError {
    constructor(message = 'Validation failed', meta = null) {
        super(message, 400, meta);
        this.name = 'ValidationError';
    }
}