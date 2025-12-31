const os = require('os');
const app = require('./app');
const { connectToDatabase } = require('./app/config/db');
const { startReminderJob } = require('./app/jobs/reminderJob');
const { initSocket } = require('./app/realtime/socket');
const { watchChanges } = require('./app/realtime/changeStreams');

const ready = connectToDatabase();
startReminderJob();

const server = app.listen(process.env.PORT, () => {
    const ip = Object.values(os.networkInterfaces())
        .flat()
        .find(details => details.family === 'IPv4' && !details.internal)?.address || 'localhost';
    console.log(`Server running at:`);
    console.log(`- http://localhost:${process.env.PORT}`);
    console.log(`- http://${ip}:${process.env.PORT}`);
});

const io = initSocket(server);
ready.then(() => watchChanges(io));
