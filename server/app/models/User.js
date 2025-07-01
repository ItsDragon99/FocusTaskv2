
const { Schema, model } = require('mongoose');
const jwt = require('jsonwebtoken');
const { hashPassword } = require('../helpers/passwordHelper');
const { AUTH_SECRET } = require('../config/config');
const { EMAIL_REGEX, HEX_COLOR_REGEX, URL_REGEX } = require('../utils/regexUtils')

const UserSchema = new Schema({
    name: {
        type: String,
        required: [true, "The name field is required."],
        trim: true,
        minlength: [2, "Name must be at least 2 characters long."],
        maxlength: [50, "Name cannot exceed 50 characters."]
    },
    email: {
        type: String,
        required: [true, "The email field is required."],
        unique: true,
        lowercase: true,
        trim: true,
        match: [
            EMAIL_REGEX,
            "Please fill a valid email address"
        ]
    },
    password: {
        type: String,
        minlength: [8, "Password must be at least 8 characters long."]
    },
    biography: {
        type: String,
        required: false,
        maxlength: [500, "Biography cannot exceed 500 characters."]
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
        required: false,
        trim: true,
        minlength: [5, "Nickname must be at least 5 characters long."],
        maxlength: [30, "Nickname cannot exceed 30 characters."]
    },
    photo: {
        type: String,
        required: false,
        match: [
            URL_REGEX,
            "Please provide a valid URL for the photo."
        ]
    },
}, { timestamps: true });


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