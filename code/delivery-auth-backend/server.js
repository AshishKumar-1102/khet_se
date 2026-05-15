require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const otpRoutes = require('./routes/otpRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware setup
app.use(express.json());
app.use(cors());

// Database connection
mongoose.connect(process.env.MONGO_URI, {
  // Use new URL parser and unified topology to avoid deprecation warnings in older mongoose versions.
  // Note: These options are no longer strictly required in Mongoose 6+, but good to have for backwards compatibility.
})
.then(() => console.log('Connected to MongoDB database'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/delivery/otp', otpRoutes);

// Healthcheck endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Delivery Authentication Server running on port ${PORT}`);
});
