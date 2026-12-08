import React, { useState, useEffect } from 'react';
import { ArrowRight, Github, Linkedin, Mail, Cpu, FolderGit2, GraduationCap, Award } from 'lucide-react';
import sathishPhoto from '../assets/sathish-profile.jpg';

const PHRASES = [
  "CSE STUDENT",
  "FULL STACK DEVELOPER",
  "WEB DEVELOPER",
  "AI & ML ENTHUSIAST",
  "SOFTWARE DEVELOPER",
  "UI & UX DEVELOPER"
];

const TypewriterText = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentPhrase = PHRASES[textIndex];

    const typingSpeed = 85;
    const deletingSpeed = 45;
    const pauseTime = 1600;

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
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 'clamp(90px, 12vw, 120px)',
        paddingBottom: '40px',
        position: 'relative',
      }}
    >
      <div className="section-container" style={{ width: '100%' }}>
        <div className="hero-grid-layout">
          {/* Left Column - Introduction Text */}
          <div className="hero-text-content">
            <div
              style={{
                fontSize: 'clamp(1rem, 2vw, 1.15rem)',
                fontWeight: 600,
                color: 'var(--accent-terracotta)',
                marginBottom: '6px',
              }}
            >
              Hi, I'm
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                fontWeight: 800,
                lineHeight: 1.15,
                marginBottom: '8px',
                letterSpacing: '-0.02em',
                color: 'var(--text-main)',
              }}
            >
              Sathish Kumar S
            </h1>

            <TypewriterText />

            <p
              style={{
                fontSize: 'clamp(0.975rem, 2vw, 1.075rem)',
                color: 'var(--text-muted)',
                marginBottom: '28px',
                maxWidth: '560px',
                lineHeight: 1.6,
                fontWeight: 500,
              }}
            >
              I build modern web applications and practical digital solutions using modern technologies.
            </p>

            {/* Responsive Action Buttons */}
            <div className="hero-buttons-wrapper">
              <a href="#projects" className="btn btn-primary hero-btn">
                View Projects <ArrowRight size={16} />
              </a>
              <a
                href="/Sathish_Kumar_S_Resume.pdf"
                download="Sathish_Kumar_S_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary hero-btn"
              >
                Download Resume
              </a>
              <a href="#contact" className="btn btn-outline hero-btn">
                Get In Touch
              </a>
            </div>

            {/* Social Links */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                paddingTop: '18px',
                borderTop: '1px solid var(--border-color)',
              }}
            >
              <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: 600 }}>Connect with me:</span>
              <div style={{ display: 'flex', gap: '10px' }}>
                <a
                  href="https://github.com/sathish781"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-main)',
                  }}
                  title="GitHub Profile"
                  aria-label="GitHub Profile"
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
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#0284c7',
                  }}
                  title="LinkedIn Profile"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="mailto:sathishkumar46506@gmail.com"
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-terracotta)',
                  }}
                  title="Send Email"
                  aria-label="Send Email"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Hero Profile Card with Sathish's Actual Photo */}
          <div className="hero-photo-wrapper">
            <div className="hero-portrait-card">
              {/* Photo Frame Container */}
              <div className="hero-portrait-frame">
                <img
                  src={sathishPhoto}
                  alt="Sathish Kumar - Full Stack Developer"
                  className="profile-image"
                />
              </div>

              {/* Title & Role */}
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '14px', marginBottom: '2px', textAlign: 'center' }}>
                Sathish Kumar S
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '12px', textAlign: 'center' }}>
                Full Stack Developer & CSE Student
              </p>

              {/* Status Badge */}
              <div className="hero-status-badge">
                <span className="hero-status-pulse-dot"></span>
                <span>Open to Internships & Opportunities</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Quick Stats */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '16px',
            marginTop: '44px',
          }}
        >
          {/* Projects */}
          <div className="glass-card" style={{ padding: '18px', textAlign: 'center' }}>
            <div style={{ color: 'var(--accent-terracotta)', marginBottom: '6px', display: 'flex', justifyContent: 'center' }}>
              <FolderGit2 size={20} />
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)' }}>Projects</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>4+ Completed</div>
          </div>

          {/* Skills */}
          <div className="glass-card" style={{ padding: '18px', textAlign: 'center' }}>
            <div style={{ color: 'var(--accent-green)', marginBottom: '6px', display: 'flex', justifyContent: 'center' }}>
              <Cpu size={20} />
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)' }}>Skills</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>10+ Technologies</div>
          </div>

          {/* Certifications */}
          <div className="glass-card" style={{ padding: '18px', textAlign: 'center' }}>
            <div style={{ color: 'var(--accent-terracotta)', marginBottom: '6px', display: 'flex', justifyContent: 'center' }}>
              <Award size={20} />
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)' }}>Certifications</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>3+ Credentials</div>
          </div>

          {/* Education */}
          <div className="glass-card" style={{ padding: '18px', textAlign: 'center' }}>
            <div style={{ color: 'var(--accent-green)', marginBottom: '6px', display: 'flex', justifyContent: 'center' }}>
              <GraduationCap size={20} />
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)' }}>Education</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>B.E. CSE Student</div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-grid-layout {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 40px;
          align-items: center;
        }

        .hero-buttons-wrapper {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 28px;
        }

        .hero-photo-wrapper {
          display: flex;
          justify-content: flex-end;
        }

        .hero-portrait-card {
          position: relative;
          width: 320px;
          max-width: 100%;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 12px;
          box-shadow: var(--shadow-md);
          transition: var(--transition-normal);
        }

        .hero-portrait-card:hover {
          border-color: var(--border-highlight);
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }

        .hero-portrait-frame {
          width: 100%;
          height: 360px;
          border-radius: 14px;
          overflow: hidden;
          background: var(--bg-secondary);
        }

        .profile-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
          border-radius: 14px;
        }

        .hero-status-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 12px;
          padding: 8px 12px;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-full);
          font-size: 0.825rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .hero-status-pulse-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent-green);
          box-shadow: 0 0 8px var(--accent-green);
        }

        @media (max-width: 992px) {
          .hero-grid-layout {
            grid-template-columns: 1fr;
            text-align: left;
          }
          .hero-photo-wrapper {
            justify-content: center;
            margin-top: 10px;
          }
          .hero-portrait-card {
            width: 100%;
            max-width: 300px;
          }
          .hero-portrait-frame {
            height: 340px;
          }
        }

        @media (max-width: 480px) {
          .hero-buttons-wrapper {
            flex-direction: column;
            width: 100%;
          }
          .hero-btn {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
