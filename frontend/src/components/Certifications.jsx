import React from 'react';
import { motion } from 'framer-motion';
import { Award, BadgeCheck, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

const Certifications = () => {
  return (
    <section id="certifications" className="section-wrap">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          style={{ marginBottom: '40px' }}
        >
          <div className="section-kicker">
            <ShieldCheck size={14} />
            Certifications
          </div>
          <h2 className="section-title">
            Verified <span className="text-neon">Credentials</span>
          </h2>
          <p className="section-desc">
            Formal technical certifications validating core computer science, frontend, cloud, and database skills.
          </p>
        </motion.div>

        <div className="certifications-grid">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover"
              style={{
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '18px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Subtle Corner Ribbon Glow */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '-36px',
                  right: '-36px',
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(255,38,63,0.18), transparent 70%)',
                  pointerEvents: 'none',
                }}
              />

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '16px' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '13px',
                      background: 'var(--accent-soft)',
                      border: '1px solid var(--border-accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent)',
                    }}
                  >
                    <BadgeCheck size={22} />
                  </div>

                  <span
                    className="font-mono"
                    style={{
                      padding: '5px 11px',
                      borderRadius: '999px',
                      fontSize: '0.73rem',
                      fontWeight: 700,
                      background: 'var(--input-bg)',
                      border: '1px solid var(--border-glass)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {cert.category}
                  </span>
                </div>

                <h3 className="font-display" style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '6px' }}>
                  {cert.title}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent)', fontSize: '0.86rem', fontWeight: 600, marginBottom: '12px' }}>
                  <Award size={15} />
                  <span>{cert.issuer}</span>
                </div>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.91rem', lineHeight: 1.6 }}>
                  {cert.summary}
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '12px', borderTop: '1px solid var(--border-subtle)' }}>
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono"
                    style={{
                      padding: '4px 10px',
                      borderRadius: '8px',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      background: 'var(--accent-soft)',
                      border: '1px solid var(--border-accent)',
                      color: 'var(--text-main)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
