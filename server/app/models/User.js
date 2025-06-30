
const { Schema, model } = require('mongoose');
const jwt = require('jsonwebtoken');
const { hashPassword } = require('../helpers/passwordHelper');
const { AUTH_SECRET } = require('../config/config');
const BaseModelSchema = require('./BaseModel')
const { EMAIL_REGEX, HEX_COLOR_REGEX, URL_REGEX } = require('../utils/regexUtils')

const UserSchema = new Schema({
    name: {
        type: String,
        required: [true, "The name field is required."],
    },
    email: {
        type: String,
        required: [true, "The email field is required."],
        unique: true,
        match: [
            EMAIL_REGEX,
            "Please fill a valid email address"
        ]
    },
    password: {
        type: String,
        required: false,
    },
    biography: {
        type: String,
        required: false,

    },
    background: {
        type: String,
        required: false,
        match: [
            HEX_COLOR_REGEX,
            "Please fill a valid hex color code"
        ],
    },
    nickname: {
        type: String,
        required: false
    },
    photo: {
        type: String,
        required: false,
        match: [
            URL_REGEX
        ]
    },
});

UserSchema.add(BaseModelSchema);

UserSchema.methods.generateToken = function () {
    const token = jwt.sign({ id: this._id }, AUTH_SECRET, {
        expiresIn: '7d',
    });
    return token;
}

UserSchema.pre('save', async function (next) {
    const user = this;
    if (!user.isModified('password')) return next();

    try {
        user.password = await hashPassword(user.password);
        next();
    } catch (err) {
        next(err);
    }
});


const User = model('User', UserSchema);

module.exports = User;