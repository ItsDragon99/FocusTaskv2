const Project = require('../models/Project');
const { tryCatchHttpUtil, tryCatchRawUtil } = require("../utils/tryCatchUtils")

exports.getAllProjects = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            return Project.find();
        },
        res, next, meta = {
            method: 'GET',
            entity: 'Project',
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
            entity: 'Project',
        }
    );
};



exports.getProjectByUser = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            return Project.find({
                $or: [
                    { owner: id },
                    { members: id }
                ]
            })
                .populate('owner', 'name photo nickname email')
                .populate('members', 'name photo nickname email');
        },
        res, next, meta = {
            method: 'GET/BY_USER',
            entity: 'Project',
        }
    );
};

exports.getMyProjects = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.user
            return Project.find({
                $or: [
                    { owner: id },
                    { members: id }
                ]
            })
                .populate('owner', 'name photo nickname email')
                .populate('members', 'name photo nickname email');
        },
        res, next, meta = {
            method: 'GET/BY_USER',
            entity: 'Project',
        }
    )
}
exports.createProject = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            return new Project(req.body).save();
        },
        res, next, meta = {
            method: 'POST',
            entity: 'Project',
            created: true
        }
    );
};

exports.updateProject = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            return Project.findByIdAndUpdate(
                id, req.body, {
                new: true,
                runValidators: true
            });
        },
        res, next, meta = {
            method: 'PUT',
            entity: 'Project',
        }
    );
};

exports.deleteProject = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            return Project.findByIdAndDelete(id);
        },
        res, next, meta = {
            method: 'DELETE',
            entity: 'Project',
        }
    );
};