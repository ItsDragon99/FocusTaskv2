const { Router } = require('express');
const router = Router();
const { authenticateToken } = require('../../middleware/authMiddleware');
const { createFocusSession, getHeatmap } = require('../../controllers/focusController');

/**
 * @route POST /api/v1/focus
 * @desc Record a finished focus session on a task the user can access
 * @body {{ task: string, minutes: number }} minutes between 1 and 180
 * @access Protected
 */
router.post('/', authenticateToken, createFocusSession);

/**
 * @route GET /api/v1/focus/heatmap?tz=
 * @desc Focus minutes per day for the last 53 weeks, grouped in the given IANA time zone
 * @access Protected
 * @returns {{ timezone: string, days: { date: string, minutes: number, sessions: number }[] }} 200
 */
router.get('/heatmap', authenticateToken, getHeatmap);

module.exports = router;
