const {Router} = require('express');
const router = Router();
const { authenticateToken } = require('../../middleware/middleware');
const {getAllUsers, getUserByUUID, updateUser, deleteUser} = require('../../controllers/userController');



// * @route GET api/user 
// * @desc Get all users
// * @access Protected
// * @returns {Array} List of all users
// * @throws {Error} If no users are found
router.get('/', authenticateToken, getAllUsers);


//* @route GET api/user/:id
//* @desc Get user by id
//* @access Protected
//* @returns {Object} User
//* @throws {Error} If no user is found
router.get('/:id',authenticateToken, getUserByUUID);

//* @route PUT api/user/:id
//* @desc Update a user
//* @access Protected
//* @returns {Object} User
//* @throws {Error} If user is not updated
router.put('/:id',authenticateToken, updateUser);

//* @route DELETE api/user/:id
//* @desc Delete a user
//* @access Protected
//* @returns {Object} User
//* @throws {Error} If user is not deleted
router.delete('/:id', authenticateToken, deleteUser);


module.exports = router;