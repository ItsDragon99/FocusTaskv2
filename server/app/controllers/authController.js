const crypto = require('crypto');
const User = require('../models/User');
const { getUserFromCookiesMiddleware } = require('../middleware/authMiddleware');
const {
    AUTH_SECRET,
    APP_FRONTEND_URL,
    GOOGLE_OAUTH_URL, GOOGLE_CLIENT_ID,
    GOOGLE_ACCESS_TOKEN_URL, GOOGLE_CLIENT_SECRET,
    GOOGLE_TOKEN_INFO_URL
} = require('../config/config');
const { verifyPassword, hashPassword } = require('../helpers/passwordHelper');
const { tryCatchHttpUtil, tryCatchRawUtil } = require('../utils/tryCatchUtils');


const GOOGLE_CALLBACK_URL = "http://localhost:3000/api/v1/auth/google/callback"
const GOOGLE_OAUTH_SCOPES = [
    "https://www.googleapis.com/auth/userinfo.email",
    "https://www.googleapis.com/auth/userinfo.profile",
];
const { ErrorResponse } = require("../responses/ErrorResponse")

exports.login = (req, res, next) => tryCatchHttpUtil(
    async () => {
        const email = req.body.email;
        const password = req.body.password;
        // Strings only: an object here would reach Mongo as a query operator
        if (typeof email !== 'string' || typeof password !== 'string' || !email || !password)
            throw new ErrorResponse('Email and password is required', 400, "BAD_REQUEST");
        const user = await User.findOne({ email });
        const { valid, legacy } = await verifyPassword(password, user?.password);
        // Same answer for an unknown email and a wrong password, so accounts cannot be probed
        if (!valid) throw new ErrorResponse('Invalid email or password', 401, 'INVALID_CREDENTIALS');
        if (legacy) await User.updateOne({ _id: user._id }, { password: await hashPassword(password) });
        const token = await user.generateToken(user);
        await saveCookies(res, token);
        return { message: 'Authenticated successfully' };
    },
    res, next, {
    method: 'POST', entity: 'user'
});


exports.loginWithGoogle = (req, res) => {
    const state = crypto.randomUUID();
    // lax: the cookie has to survive the redirect back from Google
    res.cookie('oauth_state', state, { httpOnly: true, sameSite: 'lax', maxAge: 10 * 60 * 1000 });
    const params = new URLSearchParams({
        client_id: GOOGLE_CLIENT_ID,
        redirect_uri: GOOGLE_CALLBACK_URL,
        access_type: 'offline',
        response_type: 'code',
        state,
        scope: GOOGLE_OAUTH_SCOPES.join(' '),
    });
    res.redirect(`${GOOGLE_OAUTH_URL}?${params}`);
};

exports.callbackGoogle = async (req, res) => {
    const { code, state } = req.query;
    const expectedState = req.cookies.oauth_state;
    res.clearCookie('oauth_state');
    try {
        if (!code || !state || state !== expectedState) throw new Error('Invalid OAuth state');
        const response = await fetch(GOOGLE_ACCESS_TOKEN_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
                code,
                client_id: GOOGLE_CLIENT_ID,
                client_secret: GOOGLE_CLIENT_SECRET,
                redirect_uri: GOOGLE_CALLBACK_URL,
                grant_type: 'authorization_code',
            }),
        });
        const { id_token } = await response.json();
        const tokenInfoResponse = await fetch(`${GOOGLE_TOKEN_INFO_URL}?id_token=${id_token}`);
        const { email, name, picture } = await tokenInfoResponse.json();
        if (!email) throw new Error('Google did not return an email');

        const user = await User.findOne({ email }) ?? await User.create({ email, name, photo: picture });
        const token = await user.generateToken();
        await saveCookies(res, token);
        res.redirect(APP_FRONTEND_URL);
    } catch (err) {
        console.error('Google login failed:', err.message);
        res.redirect(`${APP_FRONTEND_URL}/login?error=google`);
    }
};


exports.logout = (req, res, next) => tryCatchHttpUtil(
    async () => {
        res.clearCookie('auth_token');
        return {
            message: 'cookies clear, you are now unauthenticated'
        };
    }, res, next, {
    method: 'POST', entity: 'user'
});

exports.register = (req, res, next) => tryCatchHttpUtil(
    async () => {
        // Only what the signup form sends: plan and billing fields are set by Stripe webhooks alone
        const { name, email, password, nickname } = req.body;
        const newUser = await new User({ name, email, password, nickname }).save();
        return {
            message: 'The user was registered',
            user: newUser
        };
    },
    res, next, {
    method: 'POST', entity: 'user', created: true
});


exports.getUserFromCookies = (req, res, next) => tryCatchHttpUtil(
    async () => {
        var INFO_USER_COOKIES = await getUserFromCookiesMiddleware(req, res);
        var user = await User.findById(INFO_USER_COOKIES.id).select('-password');
        user = user.toObject();
        user.id = user._id;
        delete user._id;
        return { user };
    }, res, next, {
    method: 'GET', entity: 'user'
});


const saveCookies = async (res, token) => {
    const [error, data] = await tryCatchRawUtil(
        async () => {
            res.cookie('auth_token', token, {
                httpOnly: true,
                secure: true,
                sameSite: 'strict',
                maxAge: 7 * 24 * 60 * 60 * 1000,
            });
        }
    )
    if (error)
        throw error
    return data
}