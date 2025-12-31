const express = require('express');
const path = require('path');
const cors = require('cors');
const cookies = require('cookie-parser');
const { stripeWebhook } = require('./app/controllers/paymentController');
const API_ROUTES = require('./app/routes/api/indexRoutes');
const { errorMiddleware } = require('./app/middleware/errorMiddleware');

// Only the HTTP app: index.js adds the database, sockets and jobs, tests use it as is
const app = express();

// Before express.json: Stripe signs the raw body
app.post('/api/v1/payments/webhook', express.raw({ type: 'application/json' }), stripeWebhook);
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cookies());
app.use(cors());
app.use('/public', express.static(path.join(__dirname, 'public')));
app.use('/api/v1', API_ROUTES);
app.use(errorMiddleware);

module.exports = app;
