const Message = require('../models/Message');
const nodemailer = require('nodemailer');

// In-memory fallback database if MongoDB is not connected
const fallbackMessages = [];

// Helper function to send email notification using Gmail SMTP
const sendGmailNotification = async ({ name, email, subject, message }) => {
  const emailUser = process.env.EMAIL_USER || 'sathishkumar46506@gmail.com';
  const emailPass = process.env.EMAIL_PASS;
  const emailReceiver = process.env.EMAIL_RECEIVER || 'sathishkumar46506@gmail.com';

  if (!emailPass || emailPass.trim() === '' || emailPass === 'YOUR_GMAIL_APP_PASSWORD_HERE') {
    throw new Error('Gmail App Password (EMAIL_PASS) is missing in backend/.env file. Please paste your 16-character Gmail App Password into EMAIL_PASS in backend/.env.');
  }

  // Create Nodemailer Transporter for Gmail SMTP
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: emailUser,
      pass: emailPass.replace(/\s+/g, '') // Remove any accidental spaces
    }
  });

  const mailOptions = {
    from: `"Portfolio Contact Form" <${emailUser}>`,
    to: emailReceiver,
    replyTo: email,
    subject: `New Portfolio Contact Message: ${subject}`,
    text: `New Portfolio Contact Message\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nDate: ${new Date().toLocaleString()}\n\nMessage:\n${message}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
        <div style="background: linear-gradient(135deg, #4f46e5 0%, #0891b2 100%); padding: 18px 24px; border-radius: 8px; color: #ffffff; margin-bottom: 24px;">
          <h2 style="margin: 0; font-size: 1.3rem;">📬 New Portfolio Contact Message</h2>
        </div>

        <p style="font-size: 1rem; color: #334155; margin-bottom: 20px;">
          A visitor submitted a new inquiry through your portfolio website:
        </p>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <tr>
            <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #f1f5f9; width: 120px; color: #0f172a;">Name:</td>
            <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #334155;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #f1f5f9; color: #0f172a;">Email:</td>
            <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #4f46e5;"><a href="mailto:${email}" style="color: #4f46e5;">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #f1f5f9; color: #0f172a;">Subject:</td>
            <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #334155;">${subject}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #f1f5f9; color: #0f172a;">Submitted:</td>
            <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #64748b;">${new Date().toLocaleString()}</td>
          </tr>
        </table>

        <div style="background-color: #f8fafc; padding: 18px; border-radius: 8px; border: 1px solid #e2e8f0; margin-bottom: 24px;">
          <h4 style="margin-top: 0; margin-bottom: 10px; color: #0f172a; font-size: 1rem;">Message Content:</h4>
          <p style="margin: 0; color: #334155; line-height: 1.6; white-space: pre-wrap; font-size: 0.95rem;">${message}</p>
        </div>

        <p style="font-size: 0.85rem; color: #64748b; margin-top: 20px; border-top: 1px solid #e2e8f0; padding-top: 14px;">
          💡 Reply directly to this email to contact <strong>${name}</strong> (${email}).
        </p>
      </div>
    `
  };

  const info = await transporter.sendMail(mailOptions);
  console.log('✅ Email successfully delivered to Gmail inbox:', info.messageId);
  return info;
};

// @desc    Send a new message with real email delivery validation
// @route   POST /api/messages
// @access  Public
const createMessage = async (req, res) => {
  try {
    const { name, email, subject, message, honeypot } = req.body;

    // Anti-spam check
    if (honeypot) {
      return res.status(400).json({
        success: false,
        message: 'Spam submission detected.'
      });
    }

    // Input Validation
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid name (at least 2 characters).'
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.'
      });
    }

    if (!subject || typeof subject !== 'string' || subject.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid subject.'
      });
    }

    if (!message || typeof message !== 'string' || message.trim().length < 5) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a message (at least 5 characters).'
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    // 1. Attempt Real Email Delivery via Gmail SMTP FIRST
    try {
      await sendGmailNotification({
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage
      });
    } catch (emailError) {
      console.error('❌ Gmail SMTP Error:', emailError.message);
      return res.status(500).json({
        success: false,
        message: `Email delivery failed: ${emailError.message}`
      });
    }

    // 2. Save message record after successful email dispatch
    let newMessage;
    try {
      newMessage = await Message.create({
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage
      });
    } catch (dbErr) {
      console.warn('MongoDB fallback store:', dbErr.message);
      newMessage = {
        _id: 'msg_' + Date.now(),
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage,
        createdAt: new Date().toISOString()
      };
      fallbackMessages.unshift(newMessage);
    }

    // 3. Return verified success
    return res.status(201).json({
      success: true,
      message: 'Message sent successfully! Your email has been delivered to Sathish\'s Gmail inbox.',
      data: newMessage
    });

  } catch (error) {
    console.error('Error in createMessage controller:', error);
    return res.status(500).json({
      success: false,
      message: 'An unexpected server error occurred while sending your message.'
    });
  }
};

// @desc    Get all messages (for admin/portfolio owner)
// @route   GET /api/messages
// @access  Public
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
