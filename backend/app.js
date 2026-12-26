const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');

const messageRoutes = require('./routes/messageRoutes');
const aiRoutes = require('./routes/aiRoutes');
const projectRoutes = require('./routes/projectRoutes');

const app = express();

// Trust reverse proxy (Render, Vercel, Nginx) for accurate IP rate limiting
app.set('trust proxy', 1);

// Security headers
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }
  })
);

// Gzip/Deflate response compression
app.use(compression());

// Global API rate limiter (300 requests per 15 minutes per IP)
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please slow down and try again shortly.'
  }
});

// Strict contact form rate limiter (5 submissions per 15 minutes per IP)
const contactPostLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.method !== 'POST',
  message: {
    success: false,
    message: 'Too many contact form submissions from this IP. Please try again after 15 minutes.'
  }
});

// Strict CORS allowlist in production
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'https://sathish.is-a.dev',
  'https://www.sathish.is-a.dev',
  process.env.CLIENT_URL
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin) || process.env.NODE_ENV !== 'production') {
        callback(null, true);
      } else {
        callback(new Error('Origin not allowed by CORS policy'));
      }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-admin-key']
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

app.use('/api', globalLimiter);

// Root Health Check
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    message: 'Sathish Portfolio API Server is running smoothly.',
    timestamp: new Date().toISOString()
  });
});

// Dedicated Health Check Endpoint
app.get('/api/health', (req, res) => {
  const dbStates = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  res.status(200).json({
    status: 'ok',
    uptimeSeconds: Math.round(process.uptime()),
    database: dbStates[mongoose.connection.readyState] || 'unknown',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/messages', contactPostLimiter, messageRoutes);
app.use('/api/ai-chat', aiRoutes);
app.use('/api/projects', projectRoutes);

// 404 Handler for unknown API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found.'
  });
});

// Central Error Handling Middleware (never leaks stack traces in production)
app.use((err, req, res, next) => {
  if (err && err.message === 'Origin not allowed by CORS policy') {
    return res.status(403).json({
      success: false,
      message: 'CORS policy: Origin not allowed.'
    });
  }
  console.error('Unhandled Server Error:', err);
  return res.status(500).json({
    success: false,
    message: 'Internal server error occurred.',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

module.exports = app;
