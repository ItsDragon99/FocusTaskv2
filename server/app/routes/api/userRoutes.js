const { Router } = require('express');
const router = Router();
const { authenticateToken } = require('../../middleware/authMiddleware');
const {
    getAllUsers, getUserByUUID, updateUser, deleteUser, searchUser
} = require('../../controllers/userController');

/** 
 * @route GET /api/v1/user
 * @desc Get all users
 * @access Protected
 * @returns {Array<User>} 200 - List of users
 * @return {Empty} 204 - No content if no users found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.get('/', authenticateToken, getAllUsers);

/** 
 * @route GET /api/v1/user/search/:q
 * @desc Search users by search term
 * @access Protected
 * @returns {Array<User>} 200 - List of found users
 * @return {Empty} 204 - No users found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.get('/search', authenticateToken, searchUser);

/**
`* @route GET /api/v1/user/:id
`* @desc Get user by id
`* @access Protected
`* @returns {Object<User>} 200 - User object
`* @return {Empty} 204 - No content if no users found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.get('/:id', authenticateToken, getUserByUUID);

/**
 * @route PUT api/v1/user/:id
 * @desc Update a user
 * @access Protected
 * @returns {Empty}  204 - No content if user is updated successfully
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
*/
router.put('/:id', authenticateToken, updateUser);

/**
 * @route DELETE /api/v1/user/:id
 * @desc Delete a user
 * @access Protected
 * @returns {Empty} 204 - No content if user is deleted successfully
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.delete('/:id', authenticateToken, deleteUser);




module.exports = router;