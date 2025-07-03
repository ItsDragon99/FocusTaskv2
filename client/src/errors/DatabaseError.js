import { CustomError } from './CustomError';

export class DatabaseError extends CustomError {
    constructor(message = 'Database error') {
        super(message, 500);
        this.name = 'DatabaseError';
    }
}