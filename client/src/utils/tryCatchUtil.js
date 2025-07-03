import { ValidationError } from '../errors/ValidationError';
import { UnauthorizedError } from '../errors/UnauthorizedError';
import { NotFoundError } from '../errors/NotFoundError';
import { ForbiddenError } from '../errors/ForbiddenError';
import { DatabaseError } from '../errors/DatabaseError';
import { ConflictError } from '../errors/ConflictError';
import { CustomError } from '../errors/CustomError';

export const tryCatchUtil = (fn) => async (...args) => {
    try {
        return await fn(...args);
    } catch (error) {
        if (
            error instanceof ValidationError ||
            error instanceof UnauthorizedError ||
            error instanceof NotFoundError ||
            error instanceof ForbiddenError ||
            error instanceof DatabaseError ||
            error instanceof ConflictError ||
            error instanceof CustomError
        )
            throw error;
        throw new CustomError('Unexpected error occurred');
    }
}