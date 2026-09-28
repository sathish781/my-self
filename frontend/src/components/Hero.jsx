import React, { useState, useEffect } from 'react';
import { ArrowRight, Github, Linkedin, Mail, FileText, Sparkles, Code, CheckCircle, Award, Cpu, FolderGit2, GraduationCap } from 'lucide-react';

const PHRASES = [
  "CSE STUDENT",
  "FULL STACK DEVELOPER",
  "WEB DEVELOPER",
  "AI & ML ENTHUSIAST",
  "SOFTWARE DEVELOPER"
];

const TypewriterText = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentPhrase = PHRASES[textIndex];

    const typingSpeed = 100;   // 80-120ms per character
    const deletingSpeed = 60;  // 50-80ms per character
    const pauseTime = 1500;    // ~1.5s pause after phrase completion

    if (!isDeleting) {
      if (displayedText.length < currentPhrase.length) {
        timer = setTimeout(() => {
          setDisplayedText(currentPhrase.substring(0, displayedText.length + 1));
        }, typingSpeed);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, pauseTime);
      }
    } else {
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(currentPhrase.substring(0, displayedText.length - 1));
        }, deletingSpeed);
      } else {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % PHRASES.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, textIndex]);

  return (
    <div className="typewriter-wrapper" aria-label={`Role: ${PHRASES[textIndex]}`}>
      <span className="typewriter-text">{displayedText}</span>
      <span className="typewriter-cursor" aria-hidden="true">|</span>
    </div>
  );
};

const Hero = () => {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '120px',
        paddingBottom: '60px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Decorative Glow Spheres */}
      <div
        style={{
          position: 'absolute',
          top: '15%',
          left: '8%',
          width: '380px',
          height: '380px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.18) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none',
          filter: 'blur(45px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '8%',
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.18) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none',
          filter: 'blur(45px)',
        }}
      />

      <div className="section-container" style={{ width: '100%' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '50px',
            alignItems: 'center',
          }}
        >
          {/* Left Column - Intro Text */}
          <div>
            <div
              style={{
                fontSize: '1.25rem',
                fontWeight: 700,
                color: '#4f46e5',
                marginBottom: '8px',
                letterSpacing: '0.01em',
              }}
            >
              Hi, I'm
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.8rem, 5.5vw, 4.2rem)',
                fontWeight: 900,
                lineHeight: 1.1,
                marginBottom: '14px',
                letterSpacing: '-0.025em',
                color: '#0f172a',
              }}
            >
              <span className="gradient-text">Sathish Kumar S</span>
            </h1>

            <TypewriterText />


            <p
              style={{
                fontSize: '1.1rem',
                color: '#334155',
                marginBottom: '32px',
                maxWidth: '580px',
                lineHeight: 1.65,
                fontWeight: 500,
              }}
            >
              Passionate about building modern web applications and exploring AI powered solutions.
            </p>

            {/* Action Buttons */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '16px',
                marginBottom: '40px',
              }}
            >
              <a
                href="#projects"
                className="btn btn-primary"
                style={{
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
                  boxShadow: '0 8px 25px rgba(236, 72, 153, 0.35)',
                  padding: '14px 32px',
                  borderRadius: '9999px',
                  fontSize: '1rem',
                }}
              >
                View Projects
              </a>
              <a
                href="/Sathish_Kumar_S_Resume.pdf"
                download="Sathish_Kumar_S_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{
                  background: 'rgba(255, 255, 255, 0.4)',
                  backdropFilter: 'blur(16px)',
                  border: '1.5px solid rgba(255, 255, 255, 0.8)',
                  boxShadow: '0 8px 20px rgba(15, 23, 42, 0.06)',
                  padding: '14px 30px',
                  borderRadius: '9999px',
                  fontSize: '1rem',
                  color: '#0f172a',
                }}
              >
                Download Resume
              </a>
            </div>

            {/* Social Links & Quick Info */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                paddingTop: '20px',
                borderTop: '1px solid rgba(226, 232, 240, 0.8)',
              }}
            >
              <span style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: 600 }}>Connect with me:</span>
              <div style={{ display: 'flex', gap: '12px' }}>
                <a
                  href="https://github.com/sathish781"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.9)',
                    border: '1px solid rgba(203, 213, 225, 0.8)',
                    boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#0f172a',
                    transition: 'all 0.2s ease',
                  }}
                  title="GitHub Profile"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/sathish-kumar-s-121522400"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.9)',
                    border: '1px solid rgba(203, 213, 225, 0.8)',
                    boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#0284c7',
                    transition: 'all 0.2s ease',
                  }}
                  title="LinkedIn Profile"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="mailto:sathishkumar46506@gmail.com"
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.9)',
                    border: '1px solid rgba(203, 213, 225, 0.8)',
                    boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#4f46e5',
                    transition: 'all 0.2s ease',
                  }}
                  title="Send Email"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Design 6 Modern Glassmorphism Photo Frame */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            <div className="hero-glass-photo-card">
              {/* Circular Avatar Container */}
              <div className="hero-avatar-glow-wrapper">
                <img
                  src="/profile.jpg"
                  alt="Sathish Kumar S"
                  className="hero-avatar-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    if (e.target.nextSibling) {
                      e.target.nextSibling.style.display = 'flex';
                    }
                  }}
                />
                <div className="hero-avatar-fallback" style={{ display: 'none' }}>
                  SK
                </div>
              </div>

              {/* Status Divider Line with LED indicator */}
              <div className="hero-status-divider">
                <div className="hero-status-dot-center"></div>
              </div>

              {/* Status Text */}
              <div className="hero-status-text-content">
                <div
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: '#64748b',
                    marginBottom: '2px',
                  }}
                >
                  Open to
                </div>
                <div className="hero-status-label">
                  Internships & Opportunities
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Quick Stats - 4 Glass Cards Grid matching screenshot */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
            marginTop: '65px',
          }}
        >
          {/* Card 1: Projects */}
          <div
            className="glass-card"
            style={{
              padding: '24px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              borderRadius: '24px',
            }}
          >
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '14px',
                background: 'rgba(147, 51, 234, 0.12)',
                border: '1px solid rgba(147, 51, 234, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#9333ea',
                marginBottom: '12px',
              }}
            >
              <FolderGit2 size={24} />
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '2px' }}>
              Projects
            </div>
            <div style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 600 }}>
              4+ Completed
            </div>
          </div>

          {/* Card 2: Skills */}
          <div
            className="glass-card"
            style={{
              padding: '24px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              borderRadius: '24px',
            }}
          >
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '14px',
                background: 'rgba(8, 145, 178, 0.12)',
                border: '1px solid rgba(8, 145, 178, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0891b2',
                marginBottom: '12px',
              }}
            >
              <Cpu size={24} />
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '2px' }}>
              Skills
            </div>
            <div style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 600 }}>
              10+ Technologies
            </div>
          </div>

          {/* Card 3: Certifications */}
          <div
            className="glass-card"
            style={{
              padding: '24px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              borderRadius: '24px',
            }}
          >
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '14px',
                background: 'rgba(239, 68, 68, 0.12)',
                border: '1px solid rgba(239, 68, 68, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ef4444',
                marginBottom: '12px',
              }}
            >
              <Award size={24} />
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '2px' }}>
              Certifications
            </div>
            <div style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 600 }}>
              3+ Achievements
            </div>
          </div>

          {/* Card 4: Education */}
          <div
            className="glass-card"
            style={{
              padding: '24px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              borderRadius: '24px',
            }}
          >
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '14px',
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#10b981',
                marginBottom: '12px',
              }}
            >
              <GraduationCap size={24} />
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '2px' }}>
              Education
            </div>
            <div style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 600 }}>
              B.E. CSE Student
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

