
const { Router } = require('express');
const router = Router();

const { getProjectByUUID, createProject, deleteProject, updateProject, getMyProjects, removeMember } = require('../../controllers/projectController');
const { authenticateToken } = require('../../middleware/authMiddleware');
const { getProjectActivity } = require('../../controllers/activityController');
const { getProjectAnalytics } = require('../../controllers/analyticsController');


/**
 * @route GET /api/v1/project/:id
 * @desc Get project by id
 * @access Protected
 * @returns {Project} 200 - Project object
 * @throws {Error} 404 - Project not found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.get('/:id', authenticateToken, getProjectByUUID);

/**
 * @route POST /api/v1/project
 * @desc Create a new project
 * @access Protected
 * @returns {Project} 201 - Created project object
 * @throws {Error} 400 - Invalid input
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.post('/', authenticateToken, createProject);

/**
 * @route PUT /api/v1/project/:id
 * @desc Update a project
 * @access Protected
 * @returns {Project} 200 - Updated project object
 * @throws {Error} 400 - Invalid input
 * @throws {Error} 404 - Project not found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.put('/:id', authenticateToken, updateProject);

/**
 * @route DELETE /api/v1/project/:id
 * @desc Delete a project
 * @access Protected
 * @returns {Project} 200 - Deleted project object
 * @throws {Error} 404 - Project not found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.delete('/:id', authenticateToken, deleteProject);

/**
 * @route GET /api/v1/project/user/my-projects
 * @desc Get projects for the authenticated user
 * @access Protected
 * @returns {Array<Project>} 200 - List of user's projects
 * @throws {Error} 404 - No projects found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.get('/user/my-projects', authenticateToken, getMyProjects)

/**
 * @route DELETE /api/v1/project/:id/members/:userId
 * @desc Remove a member (owner) or leave the project (the member itself)
 * @access Protected
 */
router.delete('/:id/members/:userId', authenticateToken, removeMember);

/**
 * @route GET /api/v1/project/:id/activity?before=<ISO date>
 * @desc Latest 30 activity entries of the project, older pages with before
 * @access Protected (members)
 */
router.get('/:id/activity', authenticateToken, getProjectActivity);

/**
 * @route GET /api/v1/project/:id/analytics?tz=
 * @desc Tasks by status, open, overdue and done per member, completions per week for 8 weeks
 *       and focus minutes per member for 30 days, all computed with aggregation pipelines
 * @access Protected (members)
 */
router.get('/:id/analytics', authenticateToken, getProjectAnalytics);

module.exports = router;
