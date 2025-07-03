import { CustomError } from './CustomError';

export class ConflictError extends CustomError {
    constructor(message = 'Conflict') {
        super(message, 409);
        this.name = 'ConflictError';
    }
}