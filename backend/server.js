const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const messageRoutes = require('./routes/messageRoutes');
const aiRoutes = require('./routes/aiRoutes');
const projectRoutes = require('./routes/projectRoutes');

const app = express();

// Middleware
app.use(cors({
  origin: '*', // Allow requests from any origin for portfolio flexibility
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health Check API
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    message: '🚀 Sathish Portfolio API Server is running smoothly with AI capabilities!',
    features: ['Contact Messages API', 'AI Assistant Chatbot API', 'Project Engagement Analytics API'],
    timestamp: new Date().toISOString()
  });
});

// Routes
app.use('/api/messages', messageRoutes);
app.use('/api/ai-chat', aiRoutes);
app.use('/api/projects', projectRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error occurred.',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sathish_portfolio';

// MongoDB Connection attempt
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected successfully to MongoDB Database');
  })
  .catch((err) => {
    console.warn('⚠️  MongoDB Connection Warning:', err.message);
    console.warn('⚡ Portfolio API will operate with resilient in-memory storage mode.');
  });

app.listen(PORT, () => {
  console.log(`🌐 Server running on http://localhost:${PORT}`);
});
