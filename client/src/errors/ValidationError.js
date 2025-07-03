import { CustomError } from './CustomError';

export class ValidationError extends CustomError {
    constructor(message = 'Validation failed') {
        super(message, 400);
        this.name = 'ValidationError';
    }
}