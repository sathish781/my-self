const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const Message = require('../models/Message');

const MAX_FALLBACK_MESSAGES = 200;
const fallbackMessages = [];

const escapeHtml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const sendGmailNotification = async ({ name, email, subject, message }) => {
  const emailUser = process.env.EMAIL_USER || 'sathishkumar46506@gmail.com';
  const emailPass = process.env.EMAIL_PASS;
  const emailReceiver = process.env.EMAIL_RECEIVER || 'sathishkumar46506@gmail.com';

  if (!emailPass || emailPass.trim() === '' || emailPass === 'YOUR_GMAIL_APP_PASSWORD_HERE') {
    throw new Error('Email service is not configured on the server.');
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: emailUser,
      pass: emailPass.replace(/\s+/g, '')
    }
  });

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message);
  const timestamp = new Date().toISOString();

  const mailOptions = {
    from: `"Portfolio Contact Form" <${emailUser}>`,
    to: emailReceiver,
    replyTo: email,
    subject: `New Portfolio Contact Message: ${subject}`,
    text: `New Portfolio Contact Message\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nDate: ${timestamp}\n\nMessage:\n${message}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #27272a; border-radius: 12px; background-color: #0b0b0e; color: #f4f4f5;">
        <div style="background: linear-gradient(135deg, #ff263f 0%, #991122 100%); padding: 18px 24px; border-radius: 8px; color: #ffffff; margin-bottom: 24px;">
          <h2 style="margin: 0; font-size: 1.25rem;">New Portfolio Contact Message</h2>
        </div>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <tr>
            <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #27272a; width: 110px;">Name:</td>
            <td style="padding: 10px; border-bottom: 1px solid #27272a;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #27272a;">Email:</td>
            <td style="padding: 10px; border-bottom: 1px solid #27272a;"><a href="mailto:${safeEmail}" style="color: #ff475c;">${safeEmail}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #27272a;">Subject:</td>
            <td style="padding: 10px; border-bottom: 1px solid #27272a;">${safeSubject}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #27272a;">Submitted:</td>
            <td style="padding: 10px; border-bottom: 1px solid #27272a; color: #a1a1aa;">${timestamp}</td>
          </tr>
        </table>
        <div style="background-color: #141418; padding: 18px; border-radius: 8px; border: 1px solid #27272a;">
          <h4 style="margin-top: 0; margin-bottom: 10px; font-size: 0.95rem;">Message Content:</h4>
          <p style="margin: 0; color: #e4e4e7; line-height: 1.6; white-space: pre-wrap;">${safeMessage}</p>
        </div>
      </div>
    `
  };

  const info = await transporter.sendMail(mailOptions);
  return info;
};

// @desc    Send a new message with validation & email delivery
// @route   POST /api/messages
// @access  Public
const createMessage = async (req, res) => {
  try {
    const { name, email, subject, message, honeypot } = req.body || {};

    if (honeypot) {
      return res.status(400).json({
        success: false,
        message: 'Spam submission detected.'
      });
    }

      if (!name || typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
        return res.status(400).json({
          success: false,
        message: 'Please enter a valid name (2-100 characters).'
        });
      }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!email || typeof email !== 'string' || !emailRegex.test(email.trim()) || email.trim().length > 150) {
          return res.status(400).json({
            success: false,
            message: 'Please enter a valid email address.'
          });
        }

          if (!subject || typeof subject !== 'string' || subject.trim().length < 2 || subject.trim().length > 150) {
            return res.status(400).json({
              success: false,
        message: 'Please enter a valid subject (2-150 characters).'
            });
          }

            if (!message || typeof message !== 'string' || message.trim().length < 5 || message.trim().length > 2000) {
              return res.status(400).json({
                success: false,
        message: 'Please enter a message (5-2000 characters).'
              });
            }

            const cleanName = name.trim();
            const cleanEmail = email.trim().toLowerCase();
            const cleanSubject = subject.trim();
            const cleanMessage = message.trim();

            try {
              await sendGmailNotification({
                name: cleanName,
                email: cleanEmail,
                subject: cleanSubject,
                message: cleanMessage
              });
            } catch (emailError) {
                console.error('Gmail SMTP Error:', emailError.message);
                return res.status(502).json({
                  success: false,
        message: 'Unable to deliver email right now. Please try again later or email directly.'
                });
              }

    let newMessage;
                if (mongoose.connection.readyState === 1) {
                  newMessage = await Message.create({
                    name: cleanName,
                    email: cleanEmail,
                    subject: cleanSubject,
                    message: cleanMessage
                  });
                } else {
                  newMessage = {
                    _id: `msg_${Date.now()}`,
                    name: cleanName,
                    email: cleanEmail,
                    subject: cleanSubject,
                    message: cleanMessage,
                    createdAt: new Date().toISOString()
                  };
                  fallbackMessages.unshift(newMessage);
                  if (fallbackMessages.length > MAX_FALLBACK_MESSAGES) {
                    fallbackMessages.pop();
                  }
                }

                return res.status(201).json({
                  success: true,
      message: "Message sent successfully! Your email has been delivered to Sathish's inbox.",
                  data: {
                    _id: newMessage._id,
                    name: newMessage.name,
                    subject: newMessage.subject,
                    createdAt: newMessage.createdAt
                  }
                });
              } catch (error) {
                console.error('Error in createMessage controller:', error);
                return res.status(500).json({
                  success: false,
                  message: 'An unexpected server error occurred while sending your message.'
                });
              }
            };

            // @desc    Get paginated messages
            // @route   GET /api/messages?page=1&limit=20
            // @access  Protected if ADMIN_API_KEY is set
            const getMessages = async (req, res) => {
              try {
                if (process.env.ADMIN_API_KEY && req.headers['x-admin-key'] !== process.env.ADMIN_API_KEY) {
                  return res.status(401).json({
                    success: false,
                    message: 'Unauthorized access.'
                  });
                }

                const page = Math.max(1, parseInt(req.query.page, 10) || 1);
                const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 20));
                const skip = (page - 1) * limit;

                let messages = [];
                let total = 0;

                  if (mongoose.connection.readyState === 1) {
                    [messages, total] = await Promise.all([
                      Message.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
                      Message.countDocuments()
                    ]);
                  } else {
                    total = fallbackMessages.length;
                    messages = fallbackMessages.slice(skip, skip + limit);
                  }

                    return res.status(200).json({
                      success: true,
                      count: messages.length,
                      total,
                      page,
                      totalPages: Math.max(1, Math.ceil(total / limit)),
                      data: messages
                    });
                  } catch (error) {
                    console.error('Error fetching messages:', error);
                      return res.status(500).json({
                        success: false,
                        message: 'Server error while fetching messages.'
                      });
                    }
};

                  module.exports = {
                    createMessage,
  getMessages,
                    escapeHtml
                  };
