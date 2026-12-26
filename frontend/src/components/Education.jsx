import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="journey" className="section-wrap">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          style={{ marginBottom: '44px' }}
        >
          <div className="section-kicker">
            <GraduationCap size={14} />
            Education & Journey
          </div>
          <h2 className="section-title">
            Academic <span className="text-neon">Timeline</span>
          </h2>
          <p className="section-desc">
            Continuous academic progression from foundational schooling to full-stack & AI engineering in Computer Science.
          </p>
        </motion.div>

        {/* Vertical Animated Timeline */}
        <div style={{ position: 'relative', maxWidth: '880px', margin: '0 auto', paddingLeft: '34px' }}>
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '11px',
              top: '8px',
              bottom: '8px',
              width: '2px',
              background: 'linear-gradient(180deg, var(--accent) 0%, rgba(255,38,63,0.25) 70%, transparent 100%)',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {EDUCATION_TIMELINE.map((item, idx) => (
              <motion.div
                key={item.period + item.title}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                style={{ position: 'relative' }}
              >
                {/* Glowing Node */}
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-30px',
                    top: '28px',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: idx === 0 ? 'var(--accent)' : 'var(--bg-primary)',
                    border: '2px solid var(--accent)',
                    boxShadow: '0 0 16px var(--accent-glow)',
                  }}
                />

                <div className="glass-panel glass-panel-hover" style={{ padding: '26px' }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      marginBottom: '12px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <span
                        className="font-mono"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '5px 12px',
                          borderRadius: '999px',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          background: 'var(--accent-soft)',
                          border: '1px solid var(--border-accent)',
                          color: 'var(--accent)',
                        }}
                      >
                        <Calendar size={13} />
                        {item.period}
                      </span>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.75rem',
                          color: 'var(--text-dim)',
                          fontWeight: 600,
                        }}
                      >
                        {item.status}
                      </span>
                    </div>

                    <span
                      className="font-display"
                      style={{
                        padding: '6px 14px',
                        borderRadius: '10px',
                        fontSize: '0.88rem',
                        fontWeight: 700,
                        background: 'var(--input-bg)',
                        border: '1px solid var(--border-glass)',
                        color: idx === 0 ? 'var(--accent)' : 'var(--text-main)',
                      }}
                    >
                      {item.score}
                    </span>
                  </div>

                  <h3 className="font-display" style={{ fontSize: '1.28rem', fontWeight: 700, marginBottom: '6px' }}>
                    {item.title}
                  </h3>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '14px',
                      color: 'var(--text-muted)',
                      fontSize: '0.9rem',
                      fontWeight: 500,
                      marginBottom: '14px',
                    }}
                  >
                    <span>{item.institution}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: 'var(--text-dim)' }}>
                      <MapPin size={14} color="var(--accent)" />
                      {item.location}
                    </span>
                  </div>

                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.65, marginBottom: '14px' }}>
                    {item.description}
                  </p>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '7px' }}>
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '0.86rem',
                          color: 'var(--text-muted)',
                        }}
                      >
                        <CheckCircle2 size={15} color="var(--accent)" style={{ flexShrink: 0 }} />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
