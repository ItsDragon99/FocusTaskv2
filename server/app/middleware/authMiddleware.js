
const jwt = require('jsonwebtoken');
const { AUTH_SECRET } = require('../config/config');
const { tryCatchRawUtil } = require('../utils/tryCatchUtils');
const { ErrorResponse } = require("../responses/ErrorResponse")
/**
 * Middleware to authenticate JWT token from cookies.
 * 
 * This middleware checks for the presence of an 'auth_token' cookie in the request.
 * If the token is present, it verifies the token using the AUTH_SECRET.
 * If verification is successful, the decoded user information is attached to req.user.
 * If the token is missing or invalid, an ErrorResponse is passed to the next middleware.
 *
 * @async
 * @function authenticateToken 
 */
const authenticateToken = async (req, res, next) => {
    const [error, data] = await tryCatchRawUtil(async () => {
        const token = req.cookies.auth_token;
        if (!token) throw new ErrorResponse("No active session found. Please log in to continue.", 401, "UNAUTHORIZED");
        return jwt.verify(token, AUTH_SECRET);
    });
    if (error) return next(error);
    req.user = data
    next();
};

/**
 * Middleware to extract and verify the user from the authentication token in cookies.
 *
 * @async
 * @function getUserFromCookiesMiddleware
 * @param {Object} req - Express request object, expected to contain cookies.
 * @param {Object} res - Express response object.
 * @returns {Promise<Object>} Decoded user information from the JWT token.
 * @throws {ErrorResponse} If no token is found or verification fails.
 */
const getUserFromCookiesMiddleware = async (req, res) => {
    const [error, data] = await tryCatchRawUtil(async () => {
        const token = req.cookies.auth_token;
        if (!token) throw new ErrorResponse("No active session found. Please log in to continue.", 401, "UNAUTHORIZED");
        const decoded = jwt.verify(token, AUTH_SECRET);
        return decoded;
    });

    if (error) throw error;
    return data;
};

module.exports = { authenticateToken, getUserFromCookiesMiddleware };