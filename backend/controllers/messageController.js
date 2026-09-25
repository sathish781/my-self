const Message = require('../models/Message');

// In-memory fallback database if MongoDB is not connected
const fallbackMessages = [];

// @desc    Send a new message
// @route   POST /api/messages
// @access  Public
const createMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: name, email, subject, message.'
      });
    }

    // Email format validation
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.'
      });
    }

    let newMessage;

    try {
      // Attempt to save to MongoDB
      newMessage = await Message.create({
        name,
        email,
        subject,
        message
      });
    } catch (dbErr) {
      console.warn('MongoDB insertion fallback to in-memory store:', dbErr.message);
      newMessage = {
        _id: 'msg_' + Date.now(),
        name,
        email,
        subject,
        message,
        createdAt: new Date().toISOString(),
        isInMemory: true
      };
      fallbackMessages.unshift(newMessage);
    }

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out! Your message has been received.',
      data: newMessage
    });
  } catch (error) {
    console.error('Error creating message:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while sending message. Please try again later.'
    });
  }
};

// @desc    Get all messages (for admin/portfolio owner)
// @route   GET /api/messages
// @access  Public (or protected in admin views)
const getMessages = async (req, res) => {
  try {
    let messages = [];

    try {
      messages = await Message.find().sort({ createdAt: -1 });
    } catch (dbErr) {
      messages = fallbackMessages;
    }

    res.status(200).json({
      success: true,
      count: messages.length,
      data: messages
    });
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching messages.'
    });
  }
};

module.exports = {
  createMessage,
  getMessages
};
