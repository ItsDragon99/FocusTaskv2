const { Schema, model, Types } = require('mongoose');
const User = require('../models/User');
const { validationModelHelper } = require("../helpers/validationsSchemasHelper")

const MessageSchema = new Schema({
    content: {
        type: String,
        required: [true, "Message content is required."],
        minLength: [10, "Message content must be at least 10 characters."],
        maxLength: [500, "Message content must be at most 500 characters."]
    },
    view: {
        type: Boolean,
        default: false
    },
    sender: {
        type: Types.ObjectId,
        ref: 'User',
        required: [true, "Sender ID is required."],
        validate: {
            validator: function (value) {
                return validationModelHelper(require("./User"), value);
            },
            message: "Sender user does not exist."
        }
    },
    recipient: {
        type: Types.ObjectId,
        ref: 'User',
        required: [true, "Recipient ID is required."],
        validate: {
            validator: function (value) {
                return validationModelHelper(require("./User"), value);
            },
            message: "Recipient user does not exist."
        }
    }
}, { timestamps: true });

const Message = model('Message', MessageSchema);
module.exports = Message;