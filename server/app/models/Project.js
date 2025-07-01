const { Schema, model } = require('mongoose');
const { URL_REGEX, HEX_COLOR_REGEX } = require("../utils/regexUtils")
const User = require('../models/User');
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
            validator: async function(value) {
                const user = await User.findById(value);
                return !!user;
            },
            message: "The owner must be a valid user."
        }
    },
    members: [{
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: false,
        validate: {
            validator: async function(value) {
                if (!value) return true;
                const user = await User.findById(value);
                return !!user;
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

const Project = model('Project', ProjectSchema);
module.exports = Project;