const Project = require('../models/Project');
const Task = require('../models/Task');
const { findProjectForUser } = require('../helpers/projectAccessHelper');
const { tryCatchHttpUtil } = require("../utils/tryCatchUtils")
const { saveImageHelper, deleteImageHelper } = require('../helpers/imageHelper');

exports.getProjectByUUID = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            await findProjectForUser(id, req.user.id);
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
            const image = req.body.image ?? null;
            let imagePath = null;
            if (image && image.includes('data:image')) {
                imagePath = await saveImageHelper(req, image, req.body.name, "project");
                req.body.image = imagePath;
            } else {
                req.body.image = image;
            }
            req.body.owner = req.user.id;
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
            await findProjectForUser(id, req.user.id, { ownerOnly: true });
            delete req.body.owner;
            const image = req.body.image ?? null;
            let imagePath = null;
            if (image && image.includes('data:image')) {
                imagePath = await saveImageHelper(req, image, req.body.name, "project");
                req.body.image = imagePath;
            } else {
                req.body.image = image;
            }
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
            await findProjectForUser(id, req.user.id, { ownerOnly: true });
            await Task.deleteMany({ project: id });
            return Project.findByIdAndDelete(id);
        },
        res, next, meta = {
            method: 'DELETE',
            entity: 'Project',
        }
    );
};