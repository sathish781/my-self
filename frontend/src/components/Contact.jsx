import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '', // Anti-spam field
  });

  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: false,
    message: '',
  });

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setStatus({
        loading: false,
        success: false,
        error: true,
        message: 'Please fill in all required fields before sending.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatus({
        loading: false,
        success: false,
        error: true,
        message: 'Please enter a valid email address.',
      });
      return;
    }

    setStatus({ loading: true, success: false, error: false, message: '' });

    try {
      const response = await fetch(`${API_URL}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({
          loading: false,
          success: true,
          error: false,
          message: data.message || 'Message sent successfully! Sathish has received your email in his Gmail inbox.',
        });
        setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
      } else {
        // Real Error from backend
        setStatus({
          loading: false,
          success: false,
          error: true,
          message: data.message || 'Failed to send message. Please verify your backend Gmail App Password.',
        });
      }
    } catch (err) {
      console.error('Contact Form Submission Error:', err);
      setStatus({
        loading: false,
        success: false,
        error: true,
        message: 'Network error: Unable to connect to backend server. Please make sure the server is running.',
      });
    }
  };

  return (
    <section id="contact" style={{ background: 'rgba(10, 13, 20, 0.6)' }}>
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div className="section-title-badge">
            <MessageSquare size={14} />
            Get In Touch
          </div>
          <h2 className="section-heading">
            Let's Connect & <span className="gradient-text">Build Together</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Have a project in mind, a job opportunity, or just want to chat tech? Drop me a message below!
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px',
          }}
        >
          {/* Contact Details Sidebar */}
          <div className="glass-card" style={{ padding: '36px' }}>
            <h3 style={{ fontSize: '1.4rem', color: '#0f172a', fontWeight: 800, marginBottom: '16px' }}>
              Contact Information
            </h3>
            <p style={{ color: '#334155', fontWeight: 500, marginBottom: '32px', lineHeight: 1.6 }}>
              I am actively seeking full-time Software Developer roles and freelance opportunities. Feel free to reach out directly via email, phone, or the contact form.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    background: 'rgba(79, 70, 229, 0.1)',
                    border: '1px solid rgba(79, 70, 229, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#4f46e5',
                  }}
                >
                  <Mail size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>Email</div>
                  <a
                    href="mailto:sathishkumar46506@gmail.com"
                    style={{ fontWeight: 800, color: '#0f172a' }}
                  >
                    sathishkumar46506@gmail.com
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    background: 'rgba(147, 51, 234, 0.1)',
                    border: '1px solid rgba(147, 51, 234, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#9333ea',
                  }}
                >
                  <MapPin size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>Location</div>
                  <div style={{ fontWeight: 800, color: '#0f172a' }}>Coimbatore, Tamil Nadu, India</div>
                </div>
              </div>
            </div>

            {/* Status box */}
            <div
              style={{
                marginTop: '40px',
                padding: '16px 20px',
                borderRadius: '14px',
                background: 'rgba(5, 150, 105, 0.08)',
                border: '1px solid rgba(5, 150, 105, 0.2)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#059669',
                  boxShadow: '0 0 10px #059669',
                }}
              />
              <span style={{ fontSize: '0.875rem', color: '#059669', fontWeight: 700 }}>
                Response time: Typically within 24 hours
              </span>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="glass-card" style={{ padding: '36px' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Anti-spam honeypot input (hidden) */}
              <input
                type="text"
                name="honeypot"
                value={formData.honeypot}
                onChange={handleChange}
                style={{ display: 'none' }}
                tabIndex="-1"
                autoComplete="off"
              />

              {status.success && (
                <div
                  style={{
                    padding: '14px 18px',
                    borderRadius: '12px',
                    background: 'rgba(5, 150, 105, 0.15)',
                    border: '1px solid rgba(5, 150, 105, 0.4)',
                    color: '#059669',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                  }}
                >
                  <CheckCircle2 size={20} />
                  {status.message}
                </div>
              )}

              {status.error && (
                <div
                  style={{
                    padding: '14px 18px',
                    borderRadius: '12px',
                    background: 'rgba(220, 38, 38, 0.15)',
                    border: '1px solid rgba(220, 38, 38, 0.4)',
                    color: '#dc2626',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                  }}
                >
                  <AlertCircle size={20} />
                  {status.message}
                </div>
              )}

              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    marginBottom: '8px',
                    color: '#0f172a',
                  }}
                >
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Alex Morgan"
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.9)',
                    border: '1px solid rgba(203, 213, 225, 0.9)',
                    color: '#0f172a',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    outline: 'none',
                    boxShadow: '0 2px 6px rgba(15, 23, 42, 0.03)',
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    marginBottom: '8px',
                    color: '#0f172a',
                  }}
                >
                  Your Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="alex@example.com"
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.9)',
                    border: '1px solid rgba(203, 213, 225, 0.9)',
                    color: '#0f172a',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    outline: 'none',
                    boxShadow: '0 2px 6px rgba(15, 23, 42, 0.03)',
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    marginBottom: '8px',
                    color: '#0f172a',
                  }}
                >
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Inquiry / Job Opportunity"
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.9)',
                    border: '1px solid rgba(203, 213, 225, 0.9)',
                    color: '#0f172a',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    outline: 'none',
                    boxShadow: '0 2px 6px rgba(15, 23, 42, 0.03)',
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    marginBottom: '8px',
                    color: '#0f172a',
                  }}
                >
                  Message *
                </label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message details here..."
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.9)',
                    border: '1px solid rgba(203, 213, 225, 0.9)',
                    color: '#0f172a',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    outline: 'none',
                    resize: 'vertical',
                    boxShadow: '0 2px 6px rgba(15, 23, 42, 0.03)',
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={status.loading}
                style={{ width: '100%', padding: '14px', marginTop: '10px' }}
              >
                {status.loading ? (
                  'Sending Message...'
                ) : (
                  <>
                    Send Message <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
