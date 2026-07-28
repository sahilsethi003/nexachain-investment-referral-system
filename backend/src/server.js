const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const initCronJobs = require('./cron/roiCron');

// Load environment variables
dotenv.config();

// Connect Database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/investments', require('./routes/investmentRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));
app.use('/api/referrals', require('./routes/referralRoutes'));
app.use('/api/roi', require('./routes/roiRoutes'));
app.use('/api/cron', require('./routes/cronRoutes'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    service: 'NEXACHAIN AI API Server',
    timestamp: new Date().toISOString(),
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.send('NEXACHAIN AI Investment & Referral Backend Service API');
});

// Start Cron Job Scheduler
initCronJobs();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`[Server] NEXACHAIN AI Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
