const Project = require('../models/Project');
const { tryCatchHttpUtil, tryCatchRawUtil } = require("../utils/tryCatchUtils")

exports.getAllProjects = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            return Project.find();
        },
        res, next, meta = {
            method: 'GET',
            entity: 'project',
        }
    );
};

exports.getProjectByUUID = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            const project = await Project.findOne({ _id: id })
                .populate('owner', 'name photo nickname email')
                .populate('members', 'name photo nickname email');
            return project;
        },
        res, next, meta = {
            method: 'GET/UUID',
            entity: 'project',
        }
    );
};



exports.getProjectByUser = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            return Project.find({ owner: id })
                .populate('owner', 'name photo nickname email')
                .populate('members', 'name photo nickname email');
        },
        res, next, meta = {
            method: 'GET/BY_USER',
            entity: 'project',
        }
    );
};

exports.getMyProjects = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.user
            return Project.find({ owner: id })
                .populate('owner', 'name photo nickname email')
                .populate('members', 'name photo nickname email');
        },
        res, next, meta = {
            method: 'GET/BY_USER',
            entity: 'project',
        }
    )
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
exports.createProject = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const project = await new Project(req.body).save();
            return project;
        },
        res, next, meta = {
            method: 'POST',
            entity: 'project',
            created: true
        }
    );
};

exports.updateProject = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            return await Project.findByIdAndUpdate(
                id, req.body, {
                new: true,
                runValidators: true
            });
        },
        res, next, meta = {
            method: 'PUT',
            entity: 'project',
        }
    );
};

exports.deleteProject = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            return await Project.findByIdAndDelete(id);
        },
        res, next, meta = {
            method: 'DELETE',
            entity: 'project',
        }
    );
};