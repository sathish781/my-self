import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, MessageSquare, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });

  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: false,
    message: '',
  });

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status.error || status.success) {
      setStatus((prev) => ({ ...prev, error: false, success: false, message: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (name.length < 2) {
      setStatus({ loading: false, success: false, error: true, message: 'Please enter your name (at least 2 characters).' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus({ loading: false, success: false, error: true, message: 'Please enter a valid email address.' });
      return;
    }

    if (subject.length < 2) {
      setStatus({ loading: false, success: false, error: true, message: 'Please enter a subject (at least 2 characters).' });
      return;
    }

    if (message.length < 5) {
      setStatus({ loading: false, success: false, error: true, message: 'Please enter a message (at least 5 characters).' });
      return;
    }

    setStatus({ loading: true, success: false, error: false, message: '' });

    try {
      const response = await fetch(`${API_URL}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message, honeypot: formData.honeypot }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({
          loading: false,
          success: true,
          error: false,
          message: data.message || 'Message sent successfully!',
        });
        setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
      } else {
        setStatus({
          loading: false,
          success: false,
          error: true,
          message: data.message || 'Failed to send message. Please try again later.',
        });
      }
    } catch {
      setStatus({
        loading: false,
        success: false,
        error: true,
        message: 'Unable to reach the backend server. Please verify the API server is running or email directly.',
      });
    }
  };

  return (
    <section id="contact" className="section-wrap">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          style={{ marginBottom: '40px' }}
        >
          <div className="section-kicker">
            <MessageSquare size={14} />
            Contact
          </div>
          <h2 className="section-title">
            Let's Build <span className="text-neon">Something Remarkable</span>
          </h2>
          <p className="section-desc">
            Open to full-stack engineering roles, internship opportunities, and collaborative AI/web projects.
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Left: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-panel"
            style={{ padding: '30px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '24px' }}
          >
            <div>
              <h3 className="font-display" style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '10px' }}>
                Direct Channels
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.65, marginBottom: '24px' }}>
                Send a message through the form or connect directly via email, GitHub, or LinkedIn.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="glass-panel-hover"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '15px',
                    borderRadius: '14px',
                    background: 'var(--input-bg)',
                    border: '1px solid var(--border-glass)',
                  }}
                >
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      background: 'var(--accent-soft)',
                      border: '1px solid var(--border-accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent)',
                      flexShrink: 0,
                    }}
                  >
                    <Mail size={18} />
                  </div>
                  <div style={{ overflow: 'hidden' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 600 }}>Email</div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-main)', wordBreak: 'break-all' }}>
                      {PROFILE.email}
                    </div>
                  </div>
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel-hover"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '15px',
                    borderRadius: '14px',
                    background: 'var(--input-bg)',
                    border: '1px solid var(--border-glass)',
                  }}
                >
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      background: 'var(--accent-soft)',
                      border: '1px solid var(--border-accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent)',
                      flexShrink: 0,
                    }}
                  >
                    <Github size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 600 }}>GitHub</div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-main)' }}>
                      github.com/sathish781
                    </div>
                  </div>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel-hover"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '15px',
                    borderRadius: '14px',
                    background: 'var(--input-bg)',
                    border: '1px solid var(--border-glass)',
                  }}
                >
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      background: 'var(--accent-soft)',
                      border: '1px solid var(--border-accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent)',
                      flexShrink: 0,
                    }}
                  >
                    <Linkedin size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 600 }}>LinkedIn</div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-main)' }}>
                      Sathish Kumar S
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div
              style={{
                paddingTop: '16px',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.86rem',
                color: 'var(--text-muted)',
              }}
            >
              <MapPin size={15} color="var(--accent)" />
              <span>{PROFILE.location}</span>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            onSubmit={handleSubmit}
            noValidate
            className="glass-panel"
            style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            {/* Anti-spam Honeypot */}
            <input
              type="text"
              name="honeypot"
              value={formData.honeypot}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', opacity: 0, width: 0, height: 0 }}
            />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
              <div>
                <label htmlFor="contact-name" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '7px', color: 'var(--text-muted)' }}>
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="glass-input"
                />
              </div>

              <div>
                <label htmlFor="contact-email" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '7px', color: 'var(--text-muted)' }}>
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="glass-input"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '7px', color: 'var(--text-muted)' }}>
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project collaboration, internship, or inquiry"
                className="glass-input"
              />
            </div>

            <div>
              <label htmlFor="contact-message" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '7px', color: 'var(--text-muted)' }}>
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                className="glass-input"
                style={{ resize: 'vertical', minHeight: '126px' }}
              />
            </div>

            {status.error && (
              <div
                role="alert"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: 'rgba(255, 38, 63, 0.14)',
                  border: '1px solid var(--border-accent)',
                  color: 'var(--text-main)',
                  fontSize: '0.88rem',
                }}
              >
                <AlertCircle size={18} color="var(--accent)" style={{ flexShrink: 0 }} />
                <span>{status.message}</span>
              </div>
            )}

            {status.success && (
              <div
                role="status"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: 'rgba(34, 197, 94, 0.14)',
                  border: '1px solid rgba(34, 197, 94, 0.45)',
                  color: 'var(--text-main)',
                  fontSize: '0.88rem',
                }}
              >
                <CheckCircle2 size={18} color="var(--success)" style={{ flexShrink: 0 }} />
                <span>{status.message}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status.loading}
              className="btn-neon"
              style={{ width: '100%', marginTop: '4px' }}
            >
              {status.loading ? (
                <>
                  <Loader2 size={17} style={{ animation: 'spin 1s linear infinite' }} />
                  Sending Message...
                </>
              ) : (
                <>
                  <Send size={17} />
                  Send Message
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
