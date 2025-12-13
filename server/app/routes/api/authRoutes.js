const { Router } = require('express');
const router = Router();
const { login, loginWithGoogle, callbackGoogle,
    logout, register, getUserFromCookies } = require('../../controllers/authController');
const { limitFailures } = require('../../middleware/rateLimitMiddleware');

const authAttempts = limitFailures({ max: 10, windowMs: 15 * 60 * 1000 });


/**
 * @route POST /api/v1/auth/
 * @desc Authenticate user
 * @access Public
 * @returns {String} 200 - JWT Token
 * @throws {Error} 400 - No email or password provided
 * @throws {Error} 401 - Invalid credentials
 * @throws {Error} 429 - Too many failed attempts from this IP
 * @throws {Error} 500 - Internal server error
 */
router.post('/', authAttempts, login);

/**
 * @route GET /api/v1/auth/
 * @desc Provides a form to access with your Google account. When clicked, redirects to /api/v1/auth/google/callback
 * @access Public
 * @returns {String} 200 - Google OAuth form or redirect
 * @throws {Error} 500 - Internal server error
 */
router.get('/', loginWithGoogle);

/**
 * @route GET /api/v1/auth/google/callback
 * @desc Authenticate user with Google
 * @access Public
 * @returns {String} 200 - JWT Token
 * @throws {Error} 400 - Missing or invalid Google credentials
 * @throws {Error} 500 - Internal server error
 */
router.get('/google/callback', callbackGoogle);


/**
 * @route POST /api/v1/auth/register
 * @desc Create a new user
 * @access Public
 * @returns {Object} 201 - Created user object
 * @throws {Error} 400 - Invalid user data
 * @throws {Error} 500 - User not saved or internal server error
 */
router.post('/register', authAttempts, register);

/**
 * @route POST /api/v1/auth/signout
 * @desc Sign out user
 * @access Protected
 * @returns {String} 200 - Sign out success message
 * @throws {Error} 401 - No user found or unauthorized
 * @throws {Error} 500 - Internal server error
 */

router.post('/signout', logout);

/**
 * @route GET /api/v1/auth/getUserFromCookies
 * @desc Get user from cookies
 * @access Public
 * @returns {Object} 200 - User object
 * @throws {Error} 404 - No user found
 * @throws {Error} 500 - Internal server error
 */
router.get('/getUserFromCookies', getUserFromCookies);



module.exports = router;