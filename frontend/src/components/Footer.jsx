import React from 'react';
import { Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const Footer = () => {
  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 2,
        borderTop: '1px solid var(--border-subtle)',
        background: 'var(--bg-glass-strong)',
        backdropFilter: 'blur(18px)',
        padding: '44px 20px 30px',
      }}
    >
      <div className="container-xl">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
            marginBottom: '28px',
          }}
        >
          <div>
            <a href="#home" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <span
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '9px',
                  background: 'var(--accent-soft)',
                  border: '1px solid var(--border-accent)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent)',
                }}
              >
                <Terminal size={16} />
              </span>
              <span className="font-display" style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                Sathish<span style={{ color: 'var(--accent)' }}>.dev</span>
              </span>
            </a>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', maxWidth: '360px' }}>
              {PROFILE.role} · Building modern web platforms & applied AI systems.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', fontSize: '0.88rem', color: 'var(--text-muted)', fontWeight: 500 }}>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#journey">Journey</a>
            <a href="#certifications">Certifications</a>
            <a href="#contact">Contact</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="btn-glass"
              style={{ padding: '10px', borderRadius: '11px' }}
            >
              <Github size={17} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="btn-glass"
              style={{ padding: '10px', borderRadius: '11px' }}
            >
              <Linkedin size={17} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="btn-glass"
              style={{ padding: '10px', borderRadius: '11px' }}
            >
              <Mail size={17} />
            </a>
          </div>
        </div>

        <div
          style={{
            paddingTop: '20px',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '12px',
            fontSize: '0.82rem',
            color: 'var(--text-dim)',
          }}
        >
          <span>© {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.</span>
          <span className="font-mono" style={{ color: 'var(--accent)' }}>{PROFILE.domain}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
