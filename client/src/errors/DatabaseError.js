import { CustomError } from './CustomError';

export class DatabaseError extends CustomError {
    constructor(message = 'Database error', meta = null) {
        super(message, 500, meta);
        this.name = 'DatabaseError';
    }
}