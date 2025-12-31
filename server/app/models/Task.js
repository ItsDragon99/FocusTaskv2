const { Schema, model, Types } = require('mongoose');
const { validationModelHelper } = require("../helpers/validationsSchemasHelper")

const TaskSchema = new Schema({
    title: {
        type: String,
        minLength: [3, "Task title must be at least 3 characters."],
        maxLength: [100, "Task title cannot exceed 100 characters."],
        required: [true, "Task title is required."],
    },
    description: {
        type: String,
        minLength: [10, "Task description must be at least 10 characters."],
        maxLength: [500, "Task description cannot exceed 500 characters."],
        required: false,
    },
    due_date: {
        type: Date,
        required: [true, "Task due date is required."]
    },
    remindAt: {
        type: Date,
        required: false
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        required: false
    },
    status: {
        type: String,
        enum: ['pending', 'in-progress', 'completed'],
        required: [true, "Task status is required."]
    },
    user: {
        type: Types.ObjectId,
        ref: 'User',
        required: [true, "User ID is required."],
        validate: {
            validator: function (value) {
                return validationModelHelper(require("./User"), value);
            },
            message: "A valid user account is required to perform this action."
        }
    },
    project: {
        type: Types.ObjectId,
        ref: 'Project',
        required: [true, "Project ID is required."],
        validate: {
            validator: function (value) {
                return validationModelHelper(require("./Project"), value);
            },
            message: "A valid project is required to perform this action."
        }
    },
}, { timestamps: true });

TaskSchema.index({ remindAt: 1 }, { sparse: true });
// Titles and descriptions mix Spanish and English, so no stemming
TaskSchema.index({ title: 'text', description: 'text' }, { weights: { title: 3 }, default_language: 'none' });

const Task = model('Task', TaskSchema);

module.exports = Task;
