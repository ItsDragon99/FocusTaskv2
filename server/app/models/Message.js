const { Schema, model, Types } = require('mongoose');

const MessageSchema = new Schema({
    content: {
        type: String,
        required: true
    },
    created_at: {
        type: Date,
        default: Date.now
    },
    view: {
        type: Boolean,
        default: false
    },
    sender_id: {
        type: Types.ObjectId,
        ref: 'User',
        required: true
    },
    recipient_id: {
        type: Types.ObjectId,
        ref: 'User',
        required: true
    }
});

const Message = model('Message', MessageSchema);
module.exports = Message;