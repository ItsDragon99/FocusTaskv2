const express = require('express');
const router = express.Router();
const TASK_ROUTE = require('./taskRoutes')
const COMMENT_ROUTE = require('./commentRoutes')
const USER_ROUTE = require('./userRoutes')
const PROJECT_ROUTE = require('./projectRoutes')
const AUTH_ROUTE = require('./authRoutes')
const INVITATION_ROUTE = require('./invitationRoutes')
const NOTIFICATION_ROUTE = require('./notificationRoutes')
const PAYMENT_ROUTE = require('./paymentRoutes')
const SEARCH_ROUTE = require('./searchRoutes')
const FOCUS_ROUTE = require('./focusRoutes')


router.use('/task', TASK_ROUTE)
router.use('/comment', COMMENT_ROUTE);
router.use('/user', USER_ROUTE);
router.use('/project', PROJECT_ROUTE);
router.use('/auth', AUTH_ROUTE);
router.use('/invitation', INVITATION_ROUTE);
router.use('/notification', NOTIFICATION_ROUTE);
router.use('/payments', PAYMENT_ROUTE);
router.use('/search', SEARCH_ROUTE);
router.use('/focus', FOCUS_ROUTE);

module.exports = router;