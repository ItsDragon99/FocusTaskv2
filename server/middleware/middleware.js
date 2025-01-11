
const jwt = require('jsonwebtoken');
const {AUTH_SECRET} = require('../config/config');

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];  

    if (token == null) return res.status(401).json({message: 'Unauthorized access'});  

    jwt.verify(token, AUTH_SECRET, (err, user) => {
        if (err) return res.status(403).json({message: 'The token is not valid'}). 
        req.user = user;
        next();
    });
};

module.exports = { authenticateToken };