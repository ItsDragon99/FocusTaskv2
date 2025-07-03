import { CustomError } from './CustomError';

export class NotFoundError extends CustomError {
    constructor(message = 'Resource not found') {
        super(message, 404);
        this.name = 'NotFoundError';
    }
}