const express = require('express');
const { buildGreeting } = require('./greeting');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/greeting/:name', (req, res) => {
  res.json({ message: buildGreeting(req.params.name) });
});

module.exports = app;