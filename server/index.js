const express = require('express')
const app = express()
const { connectToDatabase } = require('./app/config/db')
const { startReminderJob } = require('./app/jobs/reminderJob')
const { initSocket } = require('./app/realtime/socket')
const { watchChanges } = require('./app/realtime/changeStreams')
const { stripeWebhook } = require('./app/controllers/paymentController')
const API_ROUTES = require("./app/routes/api/indexRoutes")
const cors = require('cors')
const cookies = require('cookie-parser')

// const corsOptions = {
//   origin: 'https://tudominio.com',
//   credentials: true, 
//   methods: ['GET', 'POST', 'PUT', 'DELETE'],
// };

const { errorMiddleware } = require('./app/middleware/errorMiddleware')
const path = require('path')
const os = require('os');

// Before express.json: Stripe signs the raw body
app.post('/api/v1/payments/webhook', express.raw({ type: 'application/json' }), stripeWebhook);
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use(cookies())
app.use(cors())
// app.use(cors(corsOptions));
//* For accessing the public folder
app.use('/public', express.static(path.join(__dirname, 'public')));
const ready = connectToDatabase();
startReminderJob();
app.use("/api/v1", API_ROUTES)
//* In this part of the code, we are setting up the Express application to use various routes for handling different API endpoints.
app.use(errorMiddleware)

const server = app.listen(process.env.PORT, () => {
    const networkInterfaces = os.networkInterfaces();
    const ip = Object.values(networkInterfaces)
        .flat()
        .find(details => details.family === 'IPv4' && !details.internal)?.address || 'localhost';
    
    console.log(`Server running at:`);
    console.log(`- http://localhost:${process.env.PORT}`);
    console.log(`- http://${ip}:${process.env.PORT}`);
});

const io = initSocket(server);
ready.then(() => watchChanges(io));
