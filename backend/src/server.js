require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Hospital Analytics API is running' });
});

// Routes
const authController = require('./controllers/auth.controller');
const queryController = require('./controllers/query.controller');

app.post('/api/auth/register', authController.register);
app.post('/api/auth/login', authController.login);

app.get('/api/queries', queryController.getQueries);
app.post('/api/queries', queryController.createQuery);
app.put('/api/queries/:id', queryController.updateQueryStatus);
app.get('/api/analytics', queryController.getAnalytics);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = { app, prisma };
