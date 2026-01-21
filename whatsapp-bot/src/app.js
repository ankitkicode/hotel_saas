const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();

const webhookRoutes = require('./routes/webhook.routes');
const errorHandler = require('./utils/errorHandler');
const { verifyWebhook, handleIncomingMessage } = require('./controllers/webhook.controller');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Routes
app.get('/api/webhook', verifyWebhook);
app.post('/api/webhook', handleIncomingMessage);


app.get('/', (req, res) => {
    res.json({ message: 'WhatsApp Hotel Bot API is running' });
});

// Error handling middleware
app.use(errorHandler);

module.exports = app;
