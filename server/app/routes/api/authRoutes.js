const { Router } = require('express');
const router = Router();

const { login, loginWithGoogle, callbackGoogle, logout, register, getUserFromCookies } = require('../../controllers/authController');


//* @route POST api/auth/
//* @desc Authenticate user
//* @access Public
//* @returns {String} Token
//* @throws {Error} If no email or password is provided
router.post('/', login);

//* @route GET api/auth/
//* @desc Provides a form to access with your account Google, when clicked in any your account it redirects to api/auth/google/callback
//* @access Public
//* @returns {String} Token
//* @throws {Error} If no email or password is provided
router.get('/', loginWithGoogle);


//* @route GET api/auth/google/callback
//* @desc Authenticate user with Google
//* @access Public
//* @returns {String} Token
//* @throws {Error} If no email or password is provided
router.get('/google/callback', callbackGoogle);


//* @route POST api/auth/register
//* @desc Create a new user
//* @access Public
//* @returns {Object} User
//* @throws {Error} If user is not saved
router.post('/register', register);

//* @route GET api/auth/signout
//* @desc Sign out user
//* @access Protected
//* @returns {String} Message
//* @throws {Error} If no user is found
router.post('/signout', logout);

//* @route GET api/auth/getUserFromCookies
//* @desc Get user from cookies
//* @access Public
//* @returns {Object} User
//* @throws {Error} If no user is found
router.get('/getUserFromCookies', getUserFromCookies);



module.exports = router;