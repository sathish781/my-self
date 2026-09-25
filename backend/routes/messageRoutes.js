const express = require('express');
const router = express.Router();
const { createMessage, getMessages } = require('../controllers/messageController');

// @route   /api/messages
router.route('/')
  .post(createMessage)
  .get(getMessages);

module.exports = router;
