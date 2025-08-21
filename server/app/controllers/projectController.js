const Project = require('../models/Project');
const Task = require('../models/Task');
const Invitation = require('../models/Invitation');
const { findProjectForUser } = require('../helpers/projectAccessHelper');
const { inviteUsers } = require('../helpers/invitationHelper');
const { ErrorResponse } = require('../responses/ErrorResponse');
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
            const invitees = req.body.members ?? [];
            req.body.members = [];
            const project = await new Project(req.body).save();
            await inviteUsers(project, req.user.id, invitees);
            return project;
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
            const project = await findProjectForUser(id, req.user.id, { ownerOnly: true });
            delete req.body.owner;
            // Members only join by accepting an invitation, here they can only be removed
            if (Array.isArray(req.body.members)) {
                const wanted = req.body.members.map(String);
                await inviteUsers(project, req.user.id, wanted);
                req.body.members = project.members.filter(member => wanted.includes(String(member)));
            }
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
            await Invitation.deleteMany({ project: id });
            return Project.findByIdAndDelete(id);
        },
        res, next, meta = {
            method: 'DELETE',
            entity: 'Project',
        }
    );
};
exports.removeMember = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id, userId } = req.params;
            const leaving = userId === req.user.id;
            const project = await findProjectForUser(id, req.user.id, { ownerOnly: !leaving });
            if (project.owner.equals(userId))
                throw new ErrorResponse('The owner cannot leave the project', 400, 'BAD_REQUEST');
            return Project.findByIdAndUpdate(id, { $pull: { members: userId } }, { new: true });
        },
        res, next, meta = {
            method: 'DELETE',
            entity: 'Project',
        }
    );
};
