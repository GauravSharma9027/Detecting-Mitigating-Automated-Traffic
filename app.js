const express = require('express');
const app = express();
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const trafficRoutes = require('./src/routes/trafficRoutes');
// Import custom configs
// const connectDB = require("./config/db");
// const rateLimiter = require("./config/rateLimit");

// per-Build middlewares
app.use(express.json());//JSON request body parse karta hai
app.use(express.urlencoded({ extended: true }));//Form data parse karta hai
// extended: false → Simple key-value parse karega
// extended: true → Nested objects bhi parse karega

// Import routes
app.use('/api/traffic',trafficRoutes);

// Apply security HTTP headers
app.use(helmet());
// Enable CORS
app.use(cors());
// Parse JSON body
app.use(express.json());
// Parse cookies
app.use(cookieParser());
// Log HTTP requests
app.use(morgan("combined"));



// Global error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal Server Error' });
});

module.exports = app;