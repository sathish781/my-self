import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart, Terminal } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer
      style={{
        background: 'rgba(255, 255, 255, 0.45)',
        backdropFilter: 'blur(20px) saturate(180%)',
        borderTop: '1px solid rgba(255, 255, 255, 0.6)',
        paddingTop: '60px',
        paddingBottom: '40px',
        position: 'relative',
      }}
    >
      <div className="section-container" style={{ padding: '0 24px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '30px',
            marginBottom: '40px',
          }}
        >
          {/* Logo & Intro */}
          <div>
            <a
              href="#hero"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '12px',
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #4f46e5 0%, #0891b2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
                }}
              >
                <Terminal size={18} color="#ffffff" />
              </div>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>
                Sathish<span style={{ color: '#0891b2' }}>.</span>dev
              </span>
            </a>
            <p style={{ color: '#475569', fontSize: '0.9rem', maxWidth: '380px', fontWeight: 500 }}>
              Full Stack Software Developer crafting scalable backend systems, REST APIs, and modern responsive user interfaces.
            </p>
          </div>

          {/* Quick Links */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
            <a href="#about" style={{ fontSize: '0.9rem', color: '#334155', fontWeight: 600 }}>
              About
            </a>
            <a href="#skills" style={{ fontSize: '0.9rem', color: '#334155', fontWeight: 600 }}>
              Skills
            </a>
            <a href="#projects" style={{ fontSize: '0.9rem', color: '#334155', fontWeight: 600 }}>
              Projects
            </a>
            <a href="#education" style={{ fontSize: '0.9rem', color: '#334155', fontWeight: 600 }}>
              Education
            </a>
            <a href="#certifications" style={{ fontSize: '0.9rem', color: '#334155', fontWeight: 600 }}>
              Certifications
            </a>
            <a href="#contact" style={{ fontSize: '0.9rem', color: '#334155', fontWeight: 600 }}>
              Contact
            </a>
          </div>

          {/* Social Links & Back To Top */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <a
              href="https://github.com/sathish781"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(241, 245, 249, 0.9)',
                border: '1px solid rgba(203, 213, 225, 0.8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0f172a',
              }}
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/sathish-kumar-s-121522400"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(241, 245, 249, 0.9)',
                border: '1px solid rgba(203, 213, 225, 0.8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0284c7',
              }}
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:sathishkumar46506@gmail.com"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(241, 245, 249, 0.9)',
                border: '1px solid rgba(203, 213, 225, 0.8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#4f46e5',
              }}
              aria-label="Email"
            >
              <Mail size={18} />
            </a>

            {/* Back to Top Button */}
            <button
              onClick={scrollToTop}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #4f46e5 0%, #0891b2 100%)',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
              }}
              title="Back to top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div
          style={{
            borderTop: '1px solid rgba(226, 232, 240, 0.8)',
            paddingTop: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            fontSize: '0.85rem',
            color: '#64748b',
            fontWeight: 500,
          }}
        >
          <div>© {new Date().getFullYear()} Sathish Kumar S. All rights reserved.</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Built with React, Express, Node.js & MongoDB
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
