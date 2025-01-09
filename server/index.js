const express = require('express')
const app = express()
const mongoose = require('mongoose')
const cors = require('cors')
const bodyParser = require('body-parser')




const TaskRoute = require('./routes/api/Task')
const CommentRoute = require('./routes/api/Comment')
const UserRoute = require('./routes/api/User')
const ProjectRoute = require('./routes/api/Project')

const path = require('path')
require('dotenv').config();

app.use(cors())
app.use(bodyParser.json())



// console.log(process.env.MONGO_URI)
mongoose
    .connect(process.env.MONGO_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log('MongoDB database Connected...'))
    .catch((err) => console.log(err))

app.use('/api/Task', TaskRoute)
// app.use('/api/Comment', CommentRoute);
app.use('/api/User', UserRoute);
// app.use('/api/Project', ProjectRoute);

app.listen(process.env.PORT, () => console.log(`App listening at http://localhost:${process.env.PORT}`))
