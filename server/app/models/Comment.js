const { Schema, model, Types } = require('mongoose');
const { validationModelHelper } = require("../helpers/validationsSchemasHelper")


const CommentSchema = new Schema({
    content: {
        type: String,
        required: [true, "Comment content is required."],
        minLength: [10, "Comment must be at least 10 characters."],
        maxLength: [500, "Comment cannot exceed 500 characters."]
    },
    user: {
        type: Types.ObjectId,
        ref: 'User',
        required: [true, "User is required."],
        validate: {
            validator: function (value) {
                return validationModelHelper(require("./User"), value);
            },
            message: "A valid user account is required to perform this action."
        }
    },
    task: {
        type: Types.ObjectId,
        ref: 'Task',
        required: [true, "Task is required."],
        validate: {
            validator: function (value) {
                return validationModelHelper(require("./Task"), value);
            },
            message: "A valid task is required to perform this action."
        }
    }
}, { timestamps: true });

const Comment = model('Comment', CommentSchema);

module.exports = Comment;
