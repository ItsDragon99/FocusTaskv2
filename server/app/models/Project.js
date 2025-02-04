const { Schema, model } = require('mongoose');
const Task = require('./Task');
const ProjectSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: false
    },
    owner: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    members: [{
        type: Schema.Types.ObjectId,
        ref: 'User'
    }],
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

ProjectSchema.pre('findOne', async function (next) {
    const projectId = this.getQuery()._id;
    this.tasks = await Task.find({ project: projectId }); 
    next();
});


const Project = model('Project', ProjectSchema);

module.exports = Project;