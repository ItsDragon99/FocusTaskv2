const mongoose = require('mongoose');
const Invitation = require('../models/Invitation');
const Project = require('../models/Project');
const { tryCatchHttpUtil } = require('../utils/tryCatchUtils');
const { findProjectForUser } = require('../helpers/projectAccessHelper');
const { inviteUsers } = require('../helpers/invitationHelper');
const { logActivity } = require('../helpers/activityHelper');
const { ErrorResponse } = require('../responses/ErrorResponse');

const USER_FIELDS = 'name photo nickname email';

exports.createInvitation = (req, res, next) => tryCatchHttpUtil(
    async () => {
        const { project: projectId, invitee } = req.body;
        if (!invitee) throw new ErrorResponse('The invitee is required', 400, 'BAD_REQUEST');
        const project = await findProjectForUser(projectId, req.user.id, { ownerOnly: true });
        const [invitation] = await inviteUsers(project, req.user.id, [invitee]);
        if (!invitation)
            throw new ErrorResponse('This user is already a member or has a pending invitation', 409, 'CONFLICT');
        return invitation;
    },
    res, next, { method: 'POST', entity: 'Invitation', created: true }
);

exports.getMyInvitations = (req, res, next) => tryCatchHttpUtil(
    async () => Invitation.find({
        invitee: req.user.id,
        status: 'pending',
        expiresAt: { $gt: new Date() }
    })
        .sort('-createdAt')
        .populate('project', 'name description image')
        .populate('inviter', USER_FIELDS),
    res, next, { method: 'GET', entity: 'Invitation' }
);

exports.getProjectInvitations = (req, res, next) => tryCatchHttpUtil(
    async () => {
        const { projectId } = req.params;
        await findProjectForUser(projectId, req.user.id);
        return Invitation.find({ project: projectId, status: 'pending' })
            .sort('-createdAt')
            .populate('invitee', USER_FIELDS);
    },
    res, next, { method: 'GET', entity: 'Invitation' }
);

exports.acceptInvitation = (req, res, next) => tryCatchHttpUtil(
    async () => {
        // Both writes succeed or neither does
        const accepted = await mongoose.connection.transaction(async (session) => {
            const invitation = await Invitation.findOneAndUpdate(
                { _id: req.params.id, invitee: req.user.id, status: 'pending', expiresAt: { $gt: new Date() } },
                { status: 'accepted' },
                { new: true, session }
            );
            if (!invitation) throw new ErrorResponse('Invitation not found or expired', 404, 'NOT_FOUND');
            await Project.updateOne(
                { _id: invitation.project },
                { $addToSet: { members: req.user.id } },
                { session }
            );
            return invitation;
        });
        logActivity({ project: accepted.project, actor: req.user.id, action: 'member.joined' });
        return accepted;
    },
    res, next, { method: 'POST', entity: 'Invitation' }
);

exports.declineInvitation = (req, res, next) => tryCatchHttpUtil(
    async () => {
        const invitation = await Invitation.findOneAndUpdate(
            { _id: req.params.id, invitee: req.user.id, status: 'pending' },
            { status: 'declined' },
            { new: true }
        );
        if (!invitation) throw new ErrorResponse('Invitation not found', 404, 'NOT_FOUND');
        return invitation;
    },
    res, next, { method: 'POST', entity: 'Invitation' }
);

exports.cancelInvitation = (req, res, next) => tryCatchHttpUtil(
    async () => {
        const invitation = await Invitation.findById(req.params.id);
        if (!invitation) return null;
        await findProjectForUser(invitation.project, req.user.id, { ownerOnly: true });
        return Invitation.findByIdAndDelete(invitation._id);
    },
    res, next, { method: 'DELETE', entity: 'Invitation' }
);
