const Project = require('../models/Project');
const User = require('../models/User');
const Invitation = require('../models/Invitation');
const { ErrorResponse } = require('../responses/ErrorResponse');

const FREE_LIMITS = { projects: 3, teamSize: 5 };

const isPro = async (userId) => (await User.findById(userId).select('plan'))?.plan === 'pro';

const upgradeError = (message) => new ErrorResponse(message, 402, 'PLAN_LIMIT');

const assertCanCreateProject = async (userId) => {
    if (await isPro(userId)) return;
    if (await Project.countDocuments({ owner: userId }) >= FREE_LIMITS.projects)
        throw upgradeError(`The Free plan allows ${FREE_LIMITS.projects} projects, upgrade to Pro for more`);
};

// Owner + members + pending invitations, so the limit cannot be dodged by inviting first
const assertTeamRoom = async (project, newPeople) => {
    if (!newPeople || await isPro(project.owner)) return;
    const pending = await Invitation.countDocuments({ project: project._id, status: 'pending' });
    if (1 + project.members.length + pending + newPeople > FREE_LIMITS.teamSize)
        throw upgradeError(`The Free plan allows teams of ${FREE_LIMITS.teamSize}, upgrade to Pro for more`);
};

module.exports = { FREE_LIMITS, assertCanCreateProject, assertTeamRoom };
