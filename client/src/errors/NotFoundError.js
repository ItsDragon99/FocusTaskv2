import { CustomError } from './CustomError';

export class NotFoundError extends CustomError {
    constructor(message = 'Resource not found', meta = null) {
        super(message, 404, meta = null);
        this.name = 'NotFoundError';
    }
}