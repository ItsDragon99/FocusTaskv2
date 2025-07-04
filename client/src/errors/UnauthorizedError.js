import { CustomError } from './CustomError';

export class UnauthorizedError extends CustomError {
    constructor(message = 'Unauthorized', meta = null) {
        super(message, 401, meta);
        this.name = 'UnauthorizedError';
    }
}