const { Router } = require('express');
const router = Router();

const { authenticateToken } = require('../../middleware/authMiddleware');
const { getAllMessages, getMessageByUUID, getMessagesByUser, createMessage, updateMessage, deleteMessage } = require('../../controllers/messageController');

/**
 * @route GET /api/v1/message
 * @desc Get all messages
 * @access Protected
 * @returns {Array<Message>} 200 - List of all messages
 * @throws {Error} 404 - No messages found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.get('/', authenticateToken, getAllMessages);

/**
 * @route GET /api/v1/message/user/:userUUID
 * @desc Get messages by user UUID
 * @access Protected
 * @param {string} userUUID - UUID of the user
 * @returns {Array<Message>} 200 - List of messages for the user
 * @throws {Error} 404 - No messages found for user
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */

router.get('/user/:userUUID', authenticateToken, getMessagesByUser);

/**
 * @route GET /api/v1/message/:id
 * @desc Get message by ID
 * @access Protected
 * @param {string} id - ID of the message
 * @returns {Message} 200 - Message object
 * @throws {Error} 404 - Message not found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.get('/:id', authenticateToken, getMessageByUUID);

/**
 * @route POST /api/v1/message
 * @desc Create a new message
 * @access Protected
 * @body {MessageInput} message - Message data
 * @returns {Message} 201 - Created message object
 * @throws {Error} 400 - Invalid input
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.post('/', authenticateToken, createMessage);


/**
 * @route PUT /api/v1/message/:id
 * @desc Update a message
 * @access Protected
 * @param {string} id - ID of the message
 * @body {MessageInput} message - Updated message data
 * @returns {Message} 200 - Updated message object
 * @throws {Error} 404 - Message not found
 * @throws {Error} 400 - Invalid input
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.put('/:id', authenticateToken, updateMessage);

/**
 * @route DELETE /api/v1/message/:id
 * @desc Delete a message
 * @access Protected
 * @param {string} id - ID of the message
 * @returns {Message} 200 - Deleted message object
 * @throws {Error} 404 - Message not found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.delete('/:id', authenticateToken, deleteMessage);

module.exports = router;