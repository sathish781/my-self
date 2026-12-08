import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Terminal } from 'lucide-react';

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
        background: 'var(--bg-card)',
        borderTop: '1px solid var(--border-color)',
        paddingTop: '50px',
        paddingBottom: '36px',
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
            gap: '24px',
            marginBottom: '32px',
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
                marginBottom: '10px',
              }}
            >
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '8px',
                  background: 'var(--text-main)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--bg-primary)',
                }}
              >
                <Terminal size={18} />
              </div>
              <span style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>
                Sathish<span style={{ color: 'var(--accent-terracotta)' }}>.</span>dev
              </span>
            </a>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', maxWidth: '380px', fontWeight: 500 }}>
              Full Stack Software Developer & B.E. Computer Science Engineering Student.
            </p>
          </div>

          {/* Quick Links */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
            <a href="#about" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              About
            </a>
            <a href="#skills" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Skills
            </a>
            <a href="#projects" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Projects
            </a>
            <a href="#education" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Education
            </a>
            <a href="#certifications" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Certifications
            </a>
            <a href="#contact" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Contact
            </a>
          </div>

          {/* Social Links & Back To Top */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <a
              href="https://github.com/sathish781"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-main)',
              }}
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/sathish-kumar-s-121522400"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0284c7',
              }}
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="mailto:sathishkumar46506@gmail.com"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary)',
              }}
              aria-label="Email"
            >
              <Mail size={16} />
            </a>

            {/* Back to Top Button */}
            <button
              onClick={scrollToTop}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--text-main)',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--bg-primary)',
                cursor: 'pointer',
              }}
              title="Back to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div
          style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: '20px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            fontSize: '0.825rem',
            color: 'var(--text-dim)',
            fontWeight: 500,
          }}
        >
          <div>© {new Date().getFullYear()} Sathish Kumar S. All rights reserved.</div>
          <div>Built with React, Express, Node.js & MongoDB</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
