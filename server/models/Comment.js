const { Schema, model, Types } = require('mongoose');

const CommentSchema = new Schema({
    content: {
        type: String,
        required: true
    },
    created_at: {
        type: Date,
        default: Date.now
    },
    user_id: {
        type: Types.ObjectId,
        ref: 'User',
        required: true
    },
    task_id: {
        type: Types.ObjectId,
        ref: 'Task',
        required: true
    }
});

const Comment = model('Comment', CommentSchema);

module.exports = Comment;
