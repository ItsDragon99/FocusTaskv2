const Invitation = require('../models/Invitation');
const { notify } = require('./notificationHelper');
const { assertTeamRoom } = require('./planHelper');

const inviteUsers = async (project, inviterId, userIds = []) => {
    const team = [project.owner, ...project.members].map(String);
    const candidates = [...new Set(userIds.map(String))].filter(id => !team.includes(id));
    if (!candidates.length) return [];

    const alreadyInvited = (await Invitation.find({
        project: project._id,
        invitee: { $in: candidates },
        status: 'pending'
    }).distinct('invitee')).map(String);

    const invitees = candidates.filter(id => !alreadyInvited.includes(id));
    await assertTeamRoom(project, invitees.length);
    const invitations = await Invitation.insertMany(
        invitees.map(invitee => ({ project: project._id, inviter: inviterId, invitee }))
    );
    notify(invitees.map(user => ({
        user, actor: inviterId, type: 'invitation', project: project._id, title: project.name
    })));
    return invitations;
};

module.exports = { inviteUsers };
