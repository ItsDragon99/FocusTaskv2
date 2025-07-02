const { Router } = require('express');
const router = Router();

const { authenticateToken } = require('../../middleware/authMiddleware');
const { getAllMessages, getMessageByUUID, getMessagesByUser, createMessage, updateMessage, deleteMessage } = require('../../controllers/messageController');


//* @route GET api/message
//* @desc Get all messages
//* @access Protected
//* @returns {Array} List of all messages
//* @throws {Error} If no messages are found
router.get('/', authenticateToken, getAllMessages);


router.get('/user/:userUUID', authenticateToken, getMessagesByUser);

//* @route GET api/message/:id
//* @desc Get message by id
//* @access Protected
//* @returns {Object} Message
//* @throws {Error} If no message is found
router.get('/:id', authenticateToken, getMessageByUUID);

//* @route POST api/message
//* @desc Create a new message
//* @access Protected
//* @returns {Object} Message
//* @throws {Error} If message is not saved
router.post('/', authenticateToken, createMessage);

//* @route PUT api/message/:id
//* @desc Update a message
//* @access Protected
//* @returns {Object} Message
//* @throws {Error} If message is not updated
router.put('/:id', authenticateToken, updateMessage);

//* @route DELETE api/message/:id
//* @desc Delete a message
//* @access Protected
//* @returns {Object} Message
//* @throws {Error} If message is not deleted
router.delete('/:id', authenticateToken, deleteMessage);

module.exports = router;