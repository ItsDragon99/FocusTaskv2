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

})
const Project = model('Project', ProjectSchema);

module.exports = Project;