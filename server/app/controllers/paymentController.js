const Stripe = require('stripe');
const User = require('../models/User');
const { ErrorResponse } = require('../responses/ErrorResponse');
const { tryCatchHttpUtil } = require('../utils/tryCatchUtils');
const { notify } = require('../helpers/notificationHelper');
const {
    STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, STRIPE_PRICE_ID_PRO, APP_FRONTEND_URL
} = require('../config/config');

const stripe = STRIPE_SECRET_KEY ? new Stripe(STRIPE_SECRET_KEY) : null;

// Past due keeps Pro while Stripe retries the charge
const PRO_STATUSES = ['active', 'trialing', 'past_due'];

const requireStripe = () => {
    if (!stripe) throw new ErrorResponse('Payments are not configured on this server', 503, 'SERVICE_UNAVAILABLE');
};

const billingUrl = (userId, query = '') => `${APP_FRONTEND_URL}/my-workspace/${userId}/subscription${query}`;

const customerFor = async (user) => {
    if (user.stripeCustomerId) return user.stripeCustomerId;
    const customer = await stripe.customers.create({
        email: user.email, name: user.name, metadata: { userId: String(user._id) }
    });
    await User.updateOne({ _id: user._id }, { stripeCustomerId: customer.id });
    return customer.id;
};

exports.createCheckout = (req, res, next) => tryCatchHttpUtil(
    async () => {
        requireStripe();
        const user = await User.findById(req.user.id);
        // Asks Stripe first, so a missed webhook cannot lead to paying twice
        const active = user.stripeCustomerId && await syncCustomer(user.stripeCustomerId);
        if (user.plan === 'pro' || PRO_STATUSES.includes(active?.status)) {
            throw new ErrorResponse('You are already on the Pro plan', 409, 'CONFLICT');
        }
        const session = await stripe.checkout.sessions.create({
            mode: 'subscription',
            customer: await customerFor(user),
            client_reference_id: String(user._id),
            line_items: [{ price: STRIPE_PRICE_ID_PRO, quantity: 1 }],
            success_url: billingUrl(user._id, '?checkout=success'),
            cancel_url: billingUrl(user._id, '?checkout=cancel'),
        });
        return { url: session.url };
    },
    res, next, { method: 'POST', entity: 'Checkout' }
);

exports.createPortal = (req, res, next) => tryCatchHttpUtil(
    async () => {
        requireStripe();
        const user = await User.findById(req.user.id);
        if (!user.stripeCustomerId) throw new ErrorResponse('There is no billing account yet', 400, 'BAD_REQUEST');
        const session = await stripe.billingPortal.sessions.create({
            customer: user.stripeCustomerId,
            return_url: billingUrl(user._id),
        });
        return { url: session.url };
    },
    res, next, { method: 'POST', entity: 'Portal' }
);

// Reads every subscription of the customer from Stripe, so events arriving out of order,
// a missed webhook or a second subscription cannot leave the wrong plan behind
const syncCustomer = async (customerId) => {
    const { data } = await stripe.subscriptions.list({ customer: customerId, status: 'all', limit: 20 });
    const subscription = data.find(item => PRO_STATUSES.includes(item.status)) ?? data[0];
    if (!subscription) return null;
    const periodEnd = subscription.items.data[0]?.current_period_end;
    await User.updateOne({ stripeCustomerId: customerId }, {
        plan: PRO_STATUSES.includes(subscription.status) ? 'pro' : 'free',
        subscription: {
            id: subscription.id,
            status: subscription.status,
            currentPeriodEnd: periodEnd && new Date(periodEnd * 1000),
            cancelAtPeriodEnd: subscription.cancel_at_period_end,
        },
    });
    return subscription;
};

exports.syncPlan = (req, res, next) => tryCatchHttpUtil(
    async () => {
        const user = await User.findById(req.user.id).select('stripeCustomerId');
        if (stripe && user.stripeCustomerId) await syncCustomer(user.stripeCustomerId);
        const fresh = await User.findById(req.user.id).select('plan subscription');
        return { plan: fresh.plan, subscription: fresh.subscription };
    },
    res, next, { method: 'GET', entity: 'Plan' }
);

const handleEvent = async ({ type, data: { object } }) => {
    switch (type) {
        case 'checkout.session.completed':
        case 'customer.subscription.updated':
        case 'customer.subscription.deleted':
            if (object.customer) await syncCustomer(object.customer);
            break;
        case 'invoice.payment_failed': {
            const user = await User.findOne({ stripeCustomerId: object.customer }).select('_id');
            if (user) notify({ user: user._id, type: 'billing', title: 'FocusTask Pro' });
            break;
        }
    }
};

exports.stripeWebhook = async (req, res) => {
    if (!stripe) return res.status(503).end();
    let event;
    try {
        event = stripe.webhooks.constructEvent(req.body, req.headers['stripe-signature'], STRIPE_WEBHOOK_SECRET);
    } catch (err) {
        return res.status(400).send(`Webhook signature error: ${err.message}`);
    }
    try {
        await handleEvent(event);
        res.json({ received: true });
    } catch (err) {
        console.error(`Stripe ${event.type} failed:`, err.message);
        res.status(500).end();
    }
};
