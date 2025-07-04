import { ValidationError } from '../errors/ValidationError';
import { UnauthorizedError } from '../errors/UnauthorizedError';
import { NotFoundError } from '../errors/NotFoundError';
import { ForbiddenError } from '../errors/ForbiddenError';
import { DatabaseError } from '../errors/DatabaseError';
import { ConflictError } from '../errors/ConflictError';
import { CustomError } from '../errors/CustomError';


export const handleErrorUtil = (err) => {
    const { status, message } = err
    const { data } = err.response
    switch (status) {
        case 400:
            return new ValidationError(message || 'Invalid data', data);
        case 401:
            return new UnauthorizedError(message || 'Unauthorized', data);
        case 403:
            return new ForbiddenError(message || 'Forbidden', data);
        case 404:
            return new NotFoundError(message || 'Resource not found', data);
        case 409:
            return new ConflictError(message || 'Conflict error', data);
        case 500:
            return new DatabaseError(message || 'Database error', data);
        default:
            return new CustomError(message || 'An unexpected error occurred', data);
    }
}
