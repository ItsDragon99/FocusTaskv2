const { Schema, model } = require('mongoose');
const { URL_REGEX } = require("../utils/regexUtils")

const { validationModelHelper } = require("../helpers/validationsSchemasHelper")

const ProjectSchema = new Schema({
    name: {
        type: String,
        required: [true, "The project must have a valid name."],
        minLength: [5, "The project name must be at least 5 characters long."],
        maxLength: [50, "The project name cannot exceed 50 characters."]
    },
    description: {
        type: String,
        required: [true, "The project must have a valid description."],
        minLength: [10, "The project description must be at least 10 characters long."],
        maxLength: [250, "The project description must have a maximum 250 characters."]
    },
    owner: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: [true, "The project must have an owner."],
        validate: {
            validator: function (value) {
                return validationModelHelper(require("./User"), value);
            },
            message: "The owner must be a valid user."
        }
    },
    members: [{
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: false,
        validate: {
            validator: function (value) {
                return validationModelHelper(require("./User"), value);
            },
            message: "Each member must be a valid user."
        }
    }],
    image: {
        type: String,
        required: false,
        match: [URL_REGEX, "The project image must be a valid URL."],
    }
}, { timestamps: true })


ProjectSchema.index({ name: 'text', description: 'text' }, { weights: { name: 3 }, default_language: 'none' });

const Project = model('Project', ProjectSchema);
module.exports = Project;