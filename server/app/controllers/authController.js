const User = require('../models/User');
const { getUserFromCookiesMiddleware } = require('../middleware/authMiddleware');
const {
    AUTH_SECRET,
    APP_FRONTEND_URL,
    GOOGLE_OAUTH_URL, GOOGLE_CLIENT_ID,
    GOOGLE_ACCESS_TOKEN_URL, GOOGLE_CLIENT_SECRET,
    GOOGLE_TOKEN_INFO_URL
} = require('../config/config');
const { comparePassword } = require('../helpers/passwordHelper');
const { tryCatchHttpUtil, tryCatchRawUtil } = require('../utils/tryCatchUtils');


const GOOGLE_CALLBACK_URL = "http://localhost:3000/api/v1/auth/google/callback"
const GOOGLE_OAUTH_SCOPES = [
    "https%3A//www.googleapis.com/auth/userinfo.email",
    "https%3A//www.googleapis.com/auth/userinfo.profile",
];
const { ErrorResponse } = require("../responses/ErrorResponse")

exports.login = (req, res, next) => tryCatchHttpUtil(
    async () => {
        const email = req.body.email;
        const password = req.body.password;
        if (!email || !password)
            throw new ErrorResponse('Email and password is required', 400, "BAD_REQUEST");
        const user = await User.findOne({ email }).orFail(
            new ErrorResponse('User not found', 404, "USER_NOT_FOUND")
        );
        await comparePassword(password, user.password);
        const token = await user.generateToken(user);
        await saveCookies(res, token);
        return {
            message: 'Authenticated successfully', token, password: user.password
        };
    },
    res, next, {
    method: 'POST', entity: 'user'
});


exports.loginWithGoogle = (req, res, next) => {
    const state = "some_state";
    const scopes = GOOGLE_OAUTH_SCOPES.join(" ");
    const url = `${GOOGLE_OAUTH_URL}?client_id=${GOOGLE_CLIENT_ID}&redirect_uri=${GOOGLE_CALLBACK_URL}&access_type=offline&response_type=code&state=${state}&scope=${scopes}`;
    res.redirect(url);
};



exports.callbackGoogle = async (req, res, next) => {
    const { code } = req.query;
    if (!code) throw new Error('No code provided');
    const data = {
        code,
        client_id: GOOGLE_CLIENT_ID,
        client_secret: GOOGLE_CLIENT_SECRET,
        redirect_uri: GOOGLE_CALLBACK_URL,
        grant_type: 'authorization_code',
    };
    const response = await fetch(GOOGLE_ACCESS_TOKEN_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(data),
    });
    const access_token_data = await response.json();
    const { id_token } = access_token_data;
    const token_info_response = await fetch(`${GOOGLE_TOKEN_INFO_URL}?id_token=${id_token}`);
    const { email, name, picture } = await token_info_response.json();  
    let user = await User.findOne({ email }).select('-password');
    if (!user) {
        const [error, data] = await tryCatchRawUtil(async () => {
            return await User.create({ email, name, photo: picture });
        })
        if (error)
            throw error
        user = data
    }
    console.log(user)
    const token = await user.generateToken(user);
    console.log(token)
    await saveCookies(res, token);
    res.redirect(APP_FRONTEND_URL);

    // res.status(200).json({ message: 'Authenticated successfully', token });        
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
        const newUser = await new User(req.body).save();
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
        var user = await User.findById(INFO_USER_COOKIES.id);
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
                maxAge: 60 * 60 * 72000,
            });
        }
    )
    if (error)
        throw error
    return data
}