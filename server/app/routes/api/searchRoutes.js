const { Router } = require('express');
const router = Router();
const { authenticateToken } = require('../../middleware/authMiddleware');
const { search } = require('../../controllers/searchController');

/**
 * @route GET /api/v1/search?q=
 * @desc Tasks and projects of the logged user that match q, ranked by the MongoDB text index
 * @access Protected
 * @returns {{ tasks: Task[], projects: Project[] }} 200
 */
router.get('/', authenticateToken, search);

module.exports = router;
