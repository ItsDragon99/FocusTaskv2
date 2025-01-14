
const jwt = require('jsonwebtoken');
const {AUTH_SECRET} = require('../config/config');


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
const authenticateToken = (req, res, next) => {
    try {
        const token = req.cookies.auth_token;
        if (!token) {
            return res.status(401).json({ error: 'Unauthorized access' });
        }
        const decoded = jwt.verify(token, AUTH_SECRET);
        req.user = decoded; 
        next(); 
    } catch (error) {
        res.status(401).json({ error: 'Token is not valid' });
    }
};

const getUserFromCookies = (req, res) => {
    try {
        const token = req.cookies.auth_token;
        if (!token) {
            return res.status(401).json({ error: 'Unauthorized access' });
        }
        const decoded = jwt.verify(token, AUTH_SECRET);
        req.user = decoded; 
        return decoded;
    } catch (error) {
        res.status(401).json({ error: 'Token is not valid' });
    }
};
module.exports = { authenticateToken, getUserFromCookies };