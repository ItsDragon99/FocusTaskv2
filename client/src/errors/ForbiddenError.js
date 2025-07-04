import { CustomError } from './CustomError';

export class ForbiddenError extends CustomError {
    constructor(message = 'Forbidden', meta = null) {
        super(message, 403, meta);
        this.name = 'ForbiddenError';
    }
}