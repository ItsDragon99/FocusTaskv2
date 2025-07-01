
const jwt = require('jsonwebtoken');
const { AUTH_SECRET } = require('../config/config');
const { tryCatchRawUtil } = require('../utils/tryCatchUtils');
const { ErrorResponse } = require("../responses/ErrorResponse")

//? Middleware to authenticate the token, I made a sudden change, I started to think, I already have the cookie so why send it in a bearer format? I leave this function commented to put some other way to do the authentication.
//* Format of token:
//* Authorization: Bearer <access_token>
// const authenticateToken = (req, res, next) => {
//     const authHeader = req.headers['authorization'];
//     const token = authHeader && authHeader.split(' ')[1];  

//     if (token == null) return res.status(401).json({message: 'Unauthorized access'});  

//     jwt.verify(token, AUTH_SECRET, (err, user) => {
//         if (err) return res.status(403).json({message: 'The token is not valid'}). 
//         req.user = user;
//         next();
//     });
// };

//* Middleware to authenticate the token.
//* The token is stored in a cookie, so we can access it with req.cookies.auth_token
//* If the token is not found, the user is not authenticated
const authenticateToken = async (req, res, next) => {
    const [error, data] = await tryCatchRawUtil(async () => {
        const token = req.cookies.auth_token;
        if (!token) throw new ErrorResponse("No active session found. Please log in to continue.", 401, "UNAUTHORIZED");
        return jwt.verify(token, AUTH_SECRET);
    });
    if (error) next(error);
    req.user = data
    next();
};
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