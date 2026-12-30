require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const courseRouter = require('./routes/courseRouter');

const app = express();
app.use(express.json());
app.use('/courses', courseRouter);

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'));

app.listen(5000, () => console.log('Server running on port 5000'));
