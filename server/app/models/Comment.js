const { Schema, model, Types } = require('mongoose');
const Task = require("./Task");
const User = require("./User");

const CommentSchema = new Schema({
    content: {
        type: String,
        required: [true, "Comment content is required."],
        minLength: [10, "Comment must be at least 10 characters."],
        maxLength: [500, "Comment cannot exceed 500 characters."]
    },
    user_id: {
        type: Types.ObjectId,
        ref: 'User',
        required: [true, "User is required."],
        validate: {
            validator: async function (value) {
                const user = await User.findById(value);
                return !!user;
            },
            message: "A valid user account is required to perform this action."
        }
    },
    task_id: {
        type: Types.ObjectId,
        ref: 'Task',
        required: [true, "Task is required."],
        validate: {
            validator: async function (value) {
                const task = await Task.findById(value);
                return !!task;
            },
            message: "A valid task is required to perform this action."
        }
    }
}, { timestamps: true });

const Comment = model('Comment', CommentSchema);

module.exports = Comment;
