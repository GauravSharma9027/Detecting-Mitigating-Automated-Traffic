const app = require('./app');
const connectDB = require('./src/config/db');
const limiter = require('./src/config/rateLimit');
const PORT = process.env.PORT || 3000;
// configure
const dotenv = require('dotenv');
dotenv.config();
// Connect to MongoDB
connectDB();
// Apply global rate limit
app.use(limiter);

app.listen(PORT, (e) => {
    if (e) return console.error('Error starting server:', e.message);
    console.log(`Server is running on port ${PORT}`);
})
