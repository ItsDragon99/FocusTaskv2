const User = require('../models/User');


const { getUserFromCookies } = require('../middleware/middleware');


const {
    AUTH_SECRET,
    APP_FRONTEND_URL,
    GOOGLE_OAUTH_URL, GOOGLE_CLIENT_ID,
    GOOGLE_ACCESS_TOKEN_URL, GOOGLE_CLIENT_SECRET,
    GOOGLE_TOKEN_INFO_URL
}
    = require('../config/config');


const { comparePassword, savePasswordInLocalStorage } = require('../helpers/passwordHelper');

const GOOGLE_CALLBACK_URL = "http://localhost:3000/api/auth/google/callback"
const GOOGLE_OAUTH_SCOPES = [
    "https%3A//www.googleapis.com/auth/userinfo.email",
    "https%3A//www.googleapis.com/auth/userinfo.profile",
];


exports.login = async (req, res) => {
    try {
        const email = req.body.email;
        const password = req.body.password;
        if (!email || !password) throw new Error('No email or password');
        const user = await User.findOne({ email });
        if (!user) throw new Error('User not found');

        const validationPassword = await comparePassword(password, user.password);
        // const validationPassword = user.password === password;
        if (!validationPassword) throw new Error('Password not valid');
        const token = user.generateToken(user);
        saveCookies(res, token);
        res.status(200).json({ message: 'Authenticated successfully', token, password: user.password });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.loginWithGoogle = async (req, res) => {
    try {
        const state = "some_state";
        const scopes = GOOGLE_OAUTH_SCOPES.join(" ");
        const GOOGLE_OAUTH_CONSENT_SCREEN_URL = `${GOOGLE_OAUTH_URL}?client_id=${GOOGLE_CLIENT_ID}&redirect_uri=${GOOGLE_CALLBACK_URL}&access_type=offline&response_type=code&state=${state}&scope=${scopes}`;

        res.redirect(GOOGLE_OAUTH_CONSENT_SCREEN_URL);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.callbackGoogle = async (req, res) => {

    console.log(req.query);
    const { code } = req.query;
    if (!code) throw new Error('No code provided');
    const data = {
        code,
        client_id: GOOGLE_CLIENT_ID,
        client_secret: GOOGLE_CLIENT_SECRET,
        redirect_uri: GOOGLE_CALLBACK_URL,
        grant_type: 'authorization_code',
    };
    console.log(data);

    const response = await fetch(GOOGLE_ACCESS_TOKEN_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(data),
    });
    const access_token_data = await response.json();

    const { id_token } = access_token_data;
    console.log("This is the token: ", id_token);

    const token_info_response = await fetch(`${GOOGLE_TOKEN_INFO_URL}?id_token=${id_token}`);

    const { email, name, picture } = await token_info_response.json();
    let user = await User.findOne({ email }).select('-password');
    if (!user) {
        user = await User.create({ email, name, photo: picture });
    }
    console.log(user);
    const token = user.generateToken(user);

    saveCookies(res, token);
    res.redirect(APP_FRONTEND_URL);
    // res.status(200).json({ message: 'Authenticated successfully', token });        
};

exports.logout = async (req, res) => {
    try {
        res.clearCookie('auth_token');
        // res.send('cookies cleares, you are unauthenticated');   
        res.status(200).json({ message: 'cookies clear, you are now unauthenticated' });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.register = async (req, res) => {
    var newUser = new User(req.body);
    try {
        newUser = await newUser.save();
        if (!newUser) throw new Error('Error, user not saved');
        res.status(200).json({ "The user was register: ": newUser });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.getUserFromCookies = async (req, res) => {
    try {
        var INFO_USER_COOKIES = getUserFromCookies(req, res);
        var user = await User.findById(INFO_USER_COOKIES.id);
        user = user.toObject();
        user.id = user._id;
        delete user._id;
        res.status(200).json({ user });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const saveCookies = async (res, token) => {
    res.cookie('auth_token', token, {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        maxAge: 60 * 60 * 72000,
    });

}