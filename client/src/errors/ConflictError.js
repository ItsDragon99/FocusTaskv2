import { CustomError } from './CustomError';

export class ConflictError extends CustomError {
    constructor(message = 'Conflict', meta = null) {
        super(message, 409, meta);
        this.name = 'ConflictError';
    }
}