const Project = require('../models/Project');


exports.getAllProjects = async (req, res) => {
    try {
        const projectList = await Project.find();
        if (!projectList.length) throw new Error('No available projects')
        res.status(200).json(projectList);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.getProjectByUUID = async (req, res) => {
    const { id } = req.params;
    try {
        const project = await Project.findOne({ _id: id }).populate('owner', 'name photo nickname email').populate('members', 'name photo nickname email');
        if (!project) throw new Error('Project not found');
        res.status(200).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.getProjectByUser = async (req, res) => {
    const { id } = req.params;
    try {
        const project = await Project.find({ owner: id }).populate('owner', 'name photo nickname email').populate('members', 'name photo nickname email');
        if (!project) throw new Error('Project not found');
        res.status(200).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.getProjectByMember = async (req, res) => {
    const { id } = req.params;
    try {
        const project = await Project.find({ members: id }).populate('owner', 'name photo nickname email').populate('members', 'name photo nickname email');
        if (!project.length) throw new Error('Project not found');
        res.status(200).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.createProject = async (req, res) => {
    try {
        const project = new Project(req.body);
        await project.save();
        if (!project) throw new Error('Error, project not saved');
        res.status(200).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.updateProject = async (req, res) => {
    const { id } = req.params;
    try {
        const updatedProject = await Project.findByIdAndUpdate(id, req.body
            , { new: true });
        if (!updatedProject) throw new Error('Error, project not updated');
        res.status(200).json({ updatedProject });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.deleteProject = async (req, res) => {
    const { id } = req.params;
    try {
        const removedProject = await Project.findByIdAndDelete(id);
        if (!removedProject) throw new Error('Error, project not deleted');
        res.status(200).send(removedProject);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}