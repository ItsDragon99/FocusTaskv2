const Project = require('../models/Project');
const { ErrorResponse } = require('../responses/ErrorResponse');

const findProjectForUser = async (projectId, userId, { ownerOnly = false } = {}) => {
    const project = await Project.findById(projectId);
    if (!project) throw new ErrorResponse('Project not found', 404, 'NOT_FOUND');

    const isOwner = project.owner.equals(userId);
    const isMember = project.members.some(member => member.equals(userId));
    if (ownerOnly ? !isOwner : !(isOwner || isMember))
        throw new ErrorResponse('You do not have access to this project', 403, 'FORBIDDEN');

    return project;
};

module.exports = { findProjectForUser };
