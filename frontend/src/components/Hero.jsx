import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Sparkles, Terminal, Mail, Cpu } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const AnimatedCounter = ({ value, decimals = 0, suffix = '' }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let frameId;
    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <span>
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
      {suffix}
    </span>
  );
};

const Hero = () => {
  return (
    <section
      id="home"
      className="section-wrap"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 'clamp(108px, 12vw, 138px)',
        paddingBottom: '56px',
      }}
    >
      <div className="container-xl">
        <div className="hero-grid">
          {/* Left Asymmetric Column: Typography, Bio, CTAs & Stats */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Status Pill */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '7px 14px',
                borderRadius: '999px',
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-accent)',
                backdropFilter: 'blur(14px)',
                marginBottom: '20px',
                fontSize: '0.82rem',
                fontWeight: 600,
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'var(--accent)',
                  boxShadow: '0 0 12px var(--accent)',
                }}
              />
              <span style={{ color: 'var(--text-muted)' }}>
                {PROFILE.greeting}
              </span>
            </div>

            {/* Oversized Animated Name Typography */}
            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.85rem, 6.2vw, 4.9rem)',
                fontWeight: 700,
                lineHeight: 0.98,
                letterSpacing: '-0.035em',
                marginBottom: '16px',
              }}
            >
              <motion.span
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12, duration: 0.6 }}
                style={{ display: 'block', color: 'var(--text-main)' }}
              >
                Sathish
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.22, duration: 0.6 }}
                className="text-neon"
                style={{ display: 'block' }}
              >
                Kumar.
              </motion.span>
            </h1>

            {/* Professional Title */}
            <div
              className="font-mono"
              style={{
                fontSize: 'clamp(0.95rem, 1.8vw, 1.15rem)',
                fontWeight: 600,
                color: 'var(--text-main)',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                flexWrap: 'wrap',
              }}
            >
              <Terminal size={18} color="var(--accent)" />
              <span>{PROFILE.role}</span>
            </div>

            {/* Short Introduction */}
            <p
              style={{
                fontSize: 'clamp(0.98rem, 1.5vw, 1.08rem)',
                color: 'var(--text-muted)',
                maxWidth: '560px',
                marginBottom: '22px',
                lineHeight: 1.7,
              }}
            >
              {PROFILE.intro}
            </p>

            {/* Currently Learning Status */}
            <div
              className="glass-panel"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 16px',
                borderRadius: '14px',
                marginBottom: '28px',
                fontSize: '0.84rem',
              }}
            >
              <Sparkles size={15} color="var(--accent)" />
              <span style={{ color: 'var(--text-dim)', fontWeight: 600 }}>Currently learning:</span>
              <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>
                {PROFILE.currentlyLearning}
              </span>
            </div>

            {/* CTA Buttons & Social Icons */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '14px',
                marginBottom: '34px',
              }}
            >
              <a href="#projects" className="btn-neon">
                View Projects
                <ArrowRight size={17} />
              </a>
              <a href="#contact" className="btn-glass">
                <Mail size={16} />
                Contact Me
              </a>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginLeft: '4px' }}>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  title="GitHub"
                  className="btn-glass"
                  style={{ padding: '12px', borderRadius: '13px' }}
                >
                  <Github size={19} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                  className="btn-glass"
                  style={{ padding: '12px', borderRadius: '13px' }}
                >
                  <Linkedin size={19} />
                </a>
              </div>
            </div>

            {/* Animated Metrics Row */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                gap: '12px',
              }}
            >
              {PROFILE.stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + idx * 0.08, duration: 0.45 }}
                  className="glass-panel"
                  style={{
                    padding: '14px 12px',
                    borderRadius: '16px',
                    textAlign: 'center',
                  }}
                >
                  <div
                    className="font-display"
                    style={{
                      fontSize: 'clamp(1.25rem, 2.4vw, 1.6rem)',
                      fontWeight: 700,
                      color: idx === 0 ? 'var(--accent)' : 'var(--text-main)',
                      lineHeight: 1.15,
                    }}
                  >
                    <AnimatedCounter
                      value={stat.value}
                      decimals={stat.decimals}
                      suffix={stat.suffix}
                    />
                  </div>
                  <div
                    style={{
                      fontSize: '0.74rem',
                      color: 'var(--text-muted)',
                      fontWeight: 600,
                      marginTop: '4px',
                    }}
                  >
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Glowing Profile Frame + 3D Floating Workspace Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative', perspective: '1200px' }}
          >
            {/* Ambient Neon Backlight */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '8%',
                borderRadius: '28px',
                background: 'radial-gradient(circle at 50% 35%, rgba(255, 38, 63, 0.36), transparent 70%)',
                filter: 'blur(38px)',
                zIndex: 0,
              }}
            />

            {/* Main Glass Identity Frame with Animated Neon Red Border */}
            <div className="profile-card-float" style={{ position: 'relative', zIndex: 1 }}>
              <div className="profile-border-glow" aria-hidden="true" />
              <motion.div
                whileHover={{ rotateY: -4, rotateX: 3 }}
                transition={{ type: 'spring', stiffness: 180, damping: 18 }}
                className="glass-panel"
                style={{
                  position: 'relative',
                  zIndex: 1,
                  padding: '18px',
                  borderRadius: '22px',
                  background: 'var(--bg-glass-strong)',
                  border: '1px solid rgba(255, 38, 63, 0.25)',
                  boxShadow: 'var(--shadow-glass), 0 0 42px rgba(255, 38, 63, 0.16)',
                }}
              >
                {/* Profile Image with Glowing Rim */}
                <div
                  style={{
                    position: 'relative',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    aspectRatio: '4 / 4.2',
                    border: '1px solid rgba(255, 38, 63, 0.35)',
                    background: '#0c0c10',
                  }}
                >
                  <motion.img
                    initial={{ scale: 1.06, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    src={PROFILE.photo}
                    alt="Sathish Kumar - Full Stack Developer portrait"
                    width="480"
                    height="504"
                    fetchpriority="high"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                      display: 'block',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(8,8,8,0.88) 0%, rgba(8,8,8,0.12) 48%, transparent 100%)',
                    }}
                  />
                  {/* Animated Online Status Pill */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '14px',
                      left: '14px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '7px',
                      padding: '5px 11px',
                      borderRadius: '999px',
                      background: 'rgba(8, 8, 8, 0.78)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.14)',
                    }}
                  >
                    <span
                      className="status-dot-pulse"
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        background: '#22c55e',
                        boxShadow: '0 0 10px #22c55e',
                      }}
                    />
                    <span className="font-mono" style={{ color: '#ffffff', fontSize: '0.7rem', fontWeight: 700 }}>
                      ONLINE
                    </span>
                  </div>

                  <div
                    style={{
                      position: 'absolute',
                      bottom: '16px',
                      left: '16px',
                      right: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                    }}
                  >
                    <div>
                      <div className="font-display" style={{ color: '#ffffff', fontWeight: 700, fontSize: '1.1rem' }}>
                        {PROFILE.fullName}
                      </div>
                      <div className="font-mono" style={{ color: '#ff5e73', fontSize: '0.76rem', fontWeight: 600 }}>
                        {PROFILE.domain}
                      </div>
                    </div>
                    <span
                      style={{
                        padding: '6px 10px',
                        borderRadius: '999px',
                        background: 'rgba(255, 38, 63, 0.2)',
                        border: '1px solid rgba(255, 38, 63, 0.5)',
                        color: '#ffffff',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                      }}
                    >
                      2024–2028
                    </span>
                  </div>
                </div>

                {/* 3D Floating Developer Workspace HUD */}
                <div
                  style={{
                    marginTop: '14px',
                    padding: '14px 16px',
                    borderRadius: '14px',
                    background: 'var(--bg-glass)',
                    border: '1px solid var(--border-glass)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        background: 'var(--accent-soft)',
                        border: '1px solid var(--border-accent)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--accent)',
                      }}
                    >
                      <Cpu size={18} />
                    </div>
                    <div>
                      <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 700 }}>
                        SYSTEM.STATUS :: ONLINE
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                        MERN · Python AI · Geospatial
                      </div>
                    </div>
                  </div>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.74rem',
                      color: 'var(--text-dim)',
                      padding: '4px 8px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    v2026
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
