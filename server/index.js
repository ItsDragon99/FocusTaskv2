const express = require('express')
const app = express()
const { connectToDatabase } = require('./app/config/db')


const cors = require('cors')
// var corsOptions = {
//     origin: "http://localhost:5173",
//     methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
//     credentials: true,

//     preflightContinue: false,
//     optionsSuccessStatus: 204
// }

const bodyParser = require('body-parser')
const cookies = require('cookie-parser')
const TaskRoute = require('./app/routes/api/taskRoutes')
const CommentRoute = require('./app/routes/api/commentRoutes')
const UserRoute = require('./app/routes/api/userRoutes')
const ProjectRoute = require('./app/routes/api/projectRoutes')

const Auth = require('./app/routes/api/authRoutes')
const { errorMiddleware } = require('./app/middleware/errorMiddleware')
const path = require('path')

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use(cookies())
app.use(cors())
// app.use(cors(corsOptions))
//* For accessing the public folder
app.use('/public', express.static(path.join(__dirname, 'public')));


connectToDatabase();
app.use('/api/Task', TaskRoute)
app.use('/api/Comment', CommentRoute);
app.use('/api/User', UserRoute);
app.use('/api/Project', ProjectRoute);
app.use('/api/Auth', Auth);

//* In this part of the code, we are setting up the Express application to use various routes for handling different API endpoints.
app.use(errorMiddleware)

app.listen(process.env.PORT, () => console.log(`App listening at http://localhost:${process.env.PORT}`))
