const { Router } = require('express');
const router = Router();
const { authenticateToken } = require('../../middleware/authMiddleware');
const { getMyNotifications, markAsRead, markAllAsRead } = require('../../controllers/notificationController');

/**
 * @route GET /api/v1/notification
 * @desc Latest 50 notifications of the logged user (reminders, assignments, comments, invitations)
 * @access Protected
 */
router.get('/', authenticateToken, getMyNotifications);

/**
 * @route POST /api/v1/notification/read
 * @desc Mark every notification of the logged user as read
 * @access Protected
 */
router.post('/read', authenticateToken, markAllAsRead);

/**
 * @route PATCH /api/v1/notification/:id/read
 * @desc Mark one notification as read
 * @access Protected
 * @returns {Empty} 204 - Updated
 * @throws {Error} 404 - Not found or not yours
 */
router.patch('/:id/read', authenticateToken, markAsRead);

module.exports = router;
