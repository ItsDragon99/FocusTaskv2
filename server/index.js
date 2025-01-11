const express = require('express')
const app = express()
require('dotenv').config();
const mongoConnection = require('./config/db')
const cors = require('cors')
const bodyParser = require('body-parser')
const cookies= require('cookie-parser')
const TaskRoute = require('./routes/api/taskRoutes')
const CommentRoute = require('./routes/api/commentRoutes')
const UserRoute = require('./routes/api/userRoutes')
const ProjectRoute = require('./routes/api/projectRoutes')

const Auth = require('./routes/api/authRoutes')

const path = require('path')
app.use(cors())
app.use(bodyParser.json())
app.use(cookies())

mongoConnection();
app.use('/api/Task', TaskRoute)
app.use('/api/Comment', CommentRoute);
app.use('/api/User', UserRoute);
app.use('/api/Project', ProjectRoute);
app.use('/api/Auth', Auth);

app.listen(process.env.PORT, () => console.log(`App listening at http://localhost:${process.env.PORT}`))
