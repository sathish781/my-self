import React from 'react';
import { ArrowRight, Github, Linkedin, Mail, FileText, Sparkles, Code, CheckCircle, Flame } from 'lucide-react';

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
          top: '20%',
          left: '10%',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none',
          filter: 'blur(40px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '10%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none',
          filter: 'blur(40px)',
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
            {/* Availability Badge */}
            <div className="section-title-badge">
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#10b981',
                  boxShadow: '0 0 10px #10b981',
                  display: 'inline-block',
                }}
              />
              Available for Full Stack & Software Roles
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontWeight: 800,
                lineHeight: 1.15,
                marginBottom: '20px',
                letterSpacing: '-0.02em',
              }}
            >
              Building Practical <br />
              <span className="gradient-text">Full-Stack Applications</span> & AI-Powered Solutions.
            </h1>

            <p
              style={{
                fontSize: '1.15rem',
                color: '#334155',
                marginBottom: '32px',
                maxWidth: '600px',
                lineHeight: 1.65,
                fontWeight: 500,
              }}
            >
              Hi, I'm <strong style={{ color: '#0f172a' }}>Sathish Kumar S</strong> — a Computer Science student and aspiring Full Stack Developer with hands-on experience in Java, Python, JavaScript, React.js, Node.js, Express.js, and MongoDB. Passionate about building practical web and application solutions, solving real-world problems, and continuously learning modern technologies.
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
              <a href="#projects" className="btn btn-primary">
                View My Work <ArrowRight size={18} />
              </a>
              <a href="#contact" className="btn btn-secondary">
                Let's Talk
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

          {/* Right Column - Profile Image Showcase & Badges */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'relative',
                width: '320px',
                height: '320px',
                maxWidth: '100%',
              }}
            >
              {/* Outer Glowing Ring */}
              <div
                style={{
                  position: 'absolute',
                  inset: '-12px',
                  borderRadius: '32px',
                  background: 'linear-gradient(135deg, #4f46e5 0%, #0891b2 50%, #9333ea 100%)',
                  opacity: 0.4,
                  filter: 'blur(20px)',
                  zIndex: 1,
                }}
              />

              {/* Profile Image Frame with Liquid Glass Effect */}
              <div
                className="liquid-glass-frame"
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  padding: 0,
                  zIndex: 2,
                }}
              >
                <img
                  src="/profile.jpg"
                  alt="Sathish - Full Stack Software Developer"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>

              {/* Floating Badge 1 - React & MERN */}
              <div
                className="glass-card animate-float"
                style={{
                  position: 'absolute',
                  bottom: '-20px',
                  left: '-30px',
                  padding: '12px 18px',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  zIndex: 3,
                }}
              >
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    background: 'rgba(79, 70, 229, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#4f46e5',
                  }}
                >
                  <Code size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0f172a' }}>
                    Full Stack Developer
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#475569', fontWeight: 600 }}>
                    MERN & Java Stack
                  </div>
                </div>
              </div>

              {/* Floating Badge 2 - Clean Code */}
              <div
                className="glass-card animate-float"
                style={{
                  position: 'absolute',
                  top: '-15px',
                  right: '-25px',
                  padding: '10px 16px',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  zIndex: 3,
                  animationDelay: '1.5s',
                }}
              >
                <CheckCircle size={18} color="#0891b2" />
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a' }}>
                  Clean & Modular Code
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Quick Stats */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            marginTop: '70px',
          }}
        >
          <div className="glass-card" style={{ padding: '20px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0284c7' }}>4+</div>
            <div style={{ fontSize: '0.9rem', color: '#334155', fontWeight: 600 }}>Full-Stack Projects</div>
          </div>
          <div className="glass-card" style={{ padding: '20px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#4f46e5' }}>MERN</div>
            <div style={{ fontSize: '0.9rem', color: '#334155', fontWeight: 600 }}>Core Tech Specialization</div>
          </div>
          <div className="glass-card" style={{ padding: '20px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#9333ea' }}>100%</div>
            <div style={{ fontSize: '0.9rem', color: '#334155', fontWeight: 600 }}>Responsive & Animated</div>
          </div>
          <div className="glass-card" style={{ padding: '20px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#059669' }}>RESTful</div>
            <div style={{ fontSize: '0.9rem', color: '#334155', fontWeight: 600 }}>API & DB Architecture</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
