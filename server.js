const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/error');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

// Route files
const auth = require('./routes/auth');
const reports = require('./routes/reports');
const animals = require('./routes/animals');
const adoptions = require('./routes/adoptions');
const donations = require('./routes/donations');
const volunteers = require('./routes/volunteers');
const dashboard = require('./routes/dashboard');

const app = express();

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Enable CORS with specific configuration
const corsOptions = {
  origin: [
    'http://localhost:5173', 
    'http://localhost:3000', 
    'http://127.0.0.1:5173',
    'https://klaus-frontend.vercel.app', // Add your Vercel URL
    'https://klaus-frontend.netlify.app', // Add your Netlify URL if using
    process.env.FRONTEND_URL // Allow dynamic frontend URL from env
  ].filter(Boolean), // Remove undefined values
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));

// Handle preflight requests
app.options('*', cors(corsOptions));

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Set static folder for uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Mount routers
app.use('/api/auth', auth);
app.use('/api/reports', reports);
app.use('/api/animals', animals);
app.use('/api/adoptions', adoptions);
app.use('/api/donations', donations);
app.use('/api/volunteers', volunteers);
app.use('/api/dashboard', dashboard);

// Root route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'KLAUS Animal Rescue API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      reports: '/api/reports',
      animals: '/api/animals',
      adoptions: '/api/adoptions',
      donations: '/api/donations',
      volunteers: '/api/volunteers',
      dashboard: '/api/dashboard'
    }
  });
});

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║   🐾  KLAUS Animal Rescue Platform API  🐾          ║
║                                                       ║
║   Server running in ${process.env.NODE_ENV} mode                ║
║   Port: ${PORT}                                        ║
║   URL: http://localhost:${PORT}                        ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
  `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`❌ Error: ${err.message}`);
  server.close(() => process.exit(1));
});

module.exports = app;
