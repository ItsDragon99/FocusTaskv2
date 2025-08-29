const express = require('express');
const router = express.Router();
const TASK_ROUTE = require('./taskRoutes')
const COMMENT_ROUTE = require('./commentRoutes')
const USER_ROUTE = require('./userRoutes')
const PROJECT_ROUTE = require('./projectRoutes')
const AUTH_ROUTE = require('./authRoutes')
const INVITATION_ROUTE = require('./invitationRoutes')


router.use('/task', TASK_ROUTE)
router.use('/comment', COMMENT_ROUTE);
router.use('/user', USER_ROUTE);
router.use('/project', PROJECT_ROUTE);
router.use('/auth', AUTH_ROUTE);
router.use('/invitation', INVITATION_ROUTE);

module.exports = router;