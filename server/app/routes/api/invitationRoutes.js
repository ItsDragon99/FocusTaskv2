const { Router } = require('express');
const router = Router();

const {
    createInvitation, getMyInvitations, getProjectInvitations,
    acceptInvitation, declineInvitation, cancelInvitation
} = require('../../controllers/invitationController');
const { authenticateToken } = require('../../middleware/authMiddleware');

/**
 * @route POST /api/v1/invitation
 * @desc Invite a user to a project (owner only)
 * @body {string} project, {string} invitee
 */
router.post('/', authenticateToken, createInvitation);

/**
 * @route GET /api/v1/invitation/me
 * @desc Pending invitations received by the current user
 */
router.get('/me', authenticateToken, getMyInvitations);

/**
 * @route GET /api/v1/invitation/project/:projectId
 * @desc Pending invitations of a project (members only)
 */
router.get('/project/:projectId', authenticateToken, getProjectInvitations);

/**
 * @route POST /api/v1/invitation/:id/accept
 * @desc Accept an invitation and join the project
 */
router.post('/:id/accept', authenticateToken, acceptInvitation);

/**
 * @route POST /api/v1/invitation/:id/decline
 */
router.post('/:id/decline', authenticateToken, declineInvitation);

/**
 * @route DELETE /api/v1/invitation/:id
 * @desc Cancel a pending invitation (project owner only)
 */
router.delete('/:id', authenticateToken, cancelInvitation);

module.exports = router;
