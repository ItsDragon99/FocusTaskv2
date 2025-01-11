const { Schema, model } = require('mongoose');

const ProjectSchema = new Schema({
    name:{
        type:String,
        required: true
    },
    description:{
        type:String,
        required: false
    },
    created_at: {
        type: Date,
        default: Date.now 
    },
    updated_at: {
        type: Date,
        default: Date.now 
    }
})
ProjectSchema.pre('save', function (next) {
    this.updated_at = Date.now();
    next();
});

const Project = model('Project', ProjectSchema);

module.exports = Project;