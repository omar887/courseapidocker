const express = require('express');
const courseRouter = require('./routes/courseRouter');

const app = express();
app.use(express.json());
app.use('/courses', courseRouter);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

module.exports = app;
