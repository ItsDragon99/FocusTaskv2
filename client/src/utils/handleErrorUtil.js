import { ValidationError } from '../errors/ValidationError';
import { UnauthorizedError } from '../errors/UnauthorizedError';
import { NotFoundError } from '../errors/NotFoundError';
import { ForbiddenError } from '../errors/ForbiddenError';
import { DatabaseError } from '../errors/DatabaseError';
import { ConflictError } from '../errors/ConflictError';
import { CustomError } from '../errors/CustomError';


export const handleErrorUtil = (err) => {
    const { status } = err
    const { data } = err.response
    switch (status) {
        case 400:
            return new ValidationError(data.error.message || 'Invalid data', data);
        case 401:
            return new UnauthorizedError(data.error.message || 'Unauthorized', data);
        case 403:
            return new ForbiddenError(data.error.message || 'Forbidden', data);
        case 404:
            return new NotFoundError(data.error.message || 'Resource not found', data);
        case 409:
            return new ConflictError(data.error.message || 'Conflict error', data);
        case 500:
            return new DatabaseError(data.error.message || 'Database error', data);
        default:
            return new CustomError(data.error.message || 'An unexpected error occurred', data);
    }
}
