import { ValidationError } from '../errors/ValidationError';
import { UnauthorizedError } from '../errors/UnauthorizedError';
import { NotFoundError } from '../errors/NotFoundError';
import { ForbiddenError } from '../errors/ForbiddenError';
import { DatabaseError } from '../errors/DatabaseError';
import { ConflictError } from '../errors/ConflictError';
import { CustomError } from '../errors/CustomError';

export const tryCatchUtil = (fn) => async (...args) => {
    try {
        const data = await fn(...args)
        return data;
    } catch (error) {
        console.log(error)
    }
}