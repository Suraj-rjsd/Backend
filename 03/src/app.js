const express = require('express');
const authRoute = require('./routes/auth.route');
const  postRoute = require('./routes/post.route');
const cookies = require('cookie-parser');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(express.json());
app.use(cookies());


app.use('/api/auth', authRoute);
app.use('/api/post', postRoute);

module.exports = app;