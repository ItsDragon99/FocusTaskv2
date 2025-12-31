const { Router } = require('express');
const router = Router();
const { authenticateToken } = require('../../middleware/authMiddleware');
const { createCheckout, createPortal, syncPlan } = require('../../controllers/paymentController');

/**
 * @route POST /api/v1/payments/checkout
 * @desc Stripe Checkout session for the Pro plan, returns { url }
 * @access Protected
 * @throws {Error} 409 - Already on Pro
 * @throws {Error} 503 - Stripe keys missing
 */
router.post('/checkout', authenticateToken, createCheckout);

/**
 * @route POST /api/v1/payments/portal
 * @desc Stripe Customer Portal session to change card, see invoices or cancel, returns { url }
 * @access Protected
 */
router.post('/portal', authenticateToken, createPortal);

/**
 * @route POST /api/v1/payments/sync
 * @desc Reads the subscription from Stripe and updates the plan, returns { plan, subscription }
 * @access Protected
 */
router.post('/sync', authenticateToken, syncPlan);

// POST /api/v1/payments/webhook is mounted in index.js, it needs the raw body to check the signature

module.exports = router;
