
const { Schema, model } = require('mongoose');
const jwt = require('jsonwebtoken');
const { hashPassword } = require('../helpers/passwordHelper');
const { AUTH_SECRET } = require('../config/config');
const { EMAIL_REGEX, HEX_COLOR_REGEX, URL_REGEX } = require('../utils/regexUtils')
const { tryCatchRawUtil } = require("../utils/tryCatchUtils")

const Project = require('./Project');
const Task = require('./Task');
const Comment = require('./Comment');
const Notification = require('./Notification');
const Invitation = require('./Invitation');
const Activity = require('./Activity');
const FocusSession = require('./FocusSession');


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
        unique: true,
        sparse: true,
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
    // Only the Stripe webhook writes these
    plan: {
        type: String,
        enum: ['free', 'pro'],
        default: 'free'
    },
    stripeCustomerId: {
        type: String,
        index: { unique: true, sparse: true }
    },
    subscription: {
        id: String,
        status: String,
        currentPeriodEnd: Date,
        cancelAtPeriodEnd: Boolean
    },
}, {
    timestamps: true,
    toJSON: {
        transform: (doc, ret) => {
            delete ret.password;
            return ret;
        }
    }
});


UserSchema.methods.generateToken = async function () {
    const [error, data] = await tryCatchRawUtil(
        async () => {
            return jwt.sign({ id: this._id }, AUTH_SECRET, {
                expiresIn: '7d',
            });

        }
    )
    if (error) throw error;
    return data;
}

UserSchema.pre('save', async function (next) {
    const user = this;
    if (!user.isModified('password')) return next();
    const [error, data] = await tryCatchRawUtil(
        async () => {
            user.password = await hashPassword(user.password);
        }
    )
    if (error) throw next(error);
    next();
});

UserSchema.pre("findOneAndDelete", async function (next) {
    const userId = this.getQuery()._id;
    const [error, data] = await tryCatchRawUtil(async () => {
        await Notification.deleteMany({ user: userId });
        await Comment.deleteMany({ user: userId });
        await Task.deleteMany({ user: userId });
        // Required here: the helper loads controllers that load this model
        await require('../helpers/projectCleanupHelper').deleteProjects({ owner: userId });
        await Project.updateMany({ members: userId }, { $pull: { members: userId } });
        await Invitation.deleteMany({ $or: [{ inviter: userId }, { invitee: userId }] });
        await Activity.deleteMany({ actor: userId });
        await FocusSession.deleteMany({ 'meta.user': userId });
    });
    if (error) return next(error);
    next();
});

const User = model('User', UserSchema);

module.exports = User;