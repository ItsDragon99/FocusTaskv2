
const { Schema, model, Types } = require('mongoose');
const jwt = require('jsonwebtoken');
const { hashPassword } = require('../helpers/passwordHelper');
const { AUTH_SECRET } = require('../config/config');

const UserSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: false
    },
    biography: {
        type: String,
        required: false
    },
    background: {
        type: String,
        required: false
    },
    nickname: {
        type: String,
        required: false
    },
    photo: {
        type: String,
        required: false
    },
    user_id: {
        type: Types.ObjectId,
    }
});



UserSchema.methods.generateToken = function () {
    // const { _doc: { password, _id, ...userWithoutPassword } } = this;
    // const userWithId = { ...userWithoutPassword, id: _id };
    // const userFinal = {
    //     name: userWithId.name || '',
    //     email: userWithId.email || '',
    //     biography: userWithId.biography || '',
    //     background: userWithId.background || '',
    //     nickname: userWithId.nickname || '',
    //     photo: userWithId.photo || '',
    //     id: userWithId.id || ''
    // };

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