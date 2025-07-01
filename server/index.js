const express = require('express')
const app = express()
const { connectToDatabase } = require('./app/config/db')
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

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use(cookies())
app.use(cors())
// app.use(cors(corsOptions));
//* For accessing the public folder
app.use('/public', express.static(path.join(__dirname, 'public')));
connectToDatabase();
app.use("/api/v1", API_ROUTES)
//* In this part of the code, we are setting up the Express application to use various routes for handling different API endpoints.
app.use(errorMiddleware)

app.listen(process.env.PORT, () => console.log(`App listening at http://localhost:${process.env.PORT}`))
