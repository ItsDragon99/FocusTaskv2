const express = require('express')
const app = express()
require('dotenv').config();
const mongoConnection = require('./config/db')


const cors = require('cors')
// var corsOptions = {
//     origin: "http://localhost:5173",
//     methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
//     credentials: true,
    
//     preflightContinue: false,
//     optionsSuccessStatus: 204
// }

const bodyParser = require('body-parser')
const cookies= require('cookie-parser')
const TaskRoute = require('./routes/api/taskRoutes')
const CommentRoute = require('./routes/api/commentRoutes')
const UserRoute = require('./routes/api/userRoutes')
const ProjectRoute = require('./routes/api/projectRoutes')

const Auth = require('./routes/api/authRoutes')

const path = require('path')

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(cookies())
app.use(cors())
// app.use(cors(corsOptions))

mongoConnection();
app.use('/api/Task', TaskRoute)
app.use('/api/Comment', CommentRoute);
app.use('/api/User', UserRoute);
app.use('/api/Project', ProjectRoute);
app.use('/api/Auth', Auth);

app.listen(process.env.PORT, () => console.log(`App listening at http://localhost:${process.env.PORT}`))
