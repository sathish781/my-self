import React from 'react';
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';
import { SKILLS_CATEGORIES } from '../data/portfolioData';
import { TechLogo } from './TechIcons';

const Skills = () => {
  return (
    <section id="skills" className="section-wrap">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          style={{ marginBottom: '40px' }}
        >
          <div className="section-kicker">
            <Layers size={14} />
            Technical Stack
          </div>
          <h2 className="section-title">
            Tools & <span className="text-neon">Technologies</span>
          </h2>
          <p className="section-desc">
            A cohesive full-stack toolkit spanning responsive frontend engineering, backend APIs, databases, and version control.
          </p>
        </motion.div>

        <div className="skills-groups-grid">
          {SKILLS_CATEGORIES.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: groupIdx * 0.06 }}
              className="glass-panel"
              style={{
                padding: '26px',
                gridColumn: groupIdx === SKILLS_CATEGORIES.length - 1 ? '1 / -1' : undefined,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '18px',
                }}
              >
                <h3 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                  {group.category}
                </h3>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.72rem',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: 'var(--accent-soft)',
                    border: '1px solid var(--border-accent)',
                    color: 'var(--accent)',
                    fontWeight: 600,
                  }}
                >
                  {group.accent}
                </span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
                  gap: '12px',
                }}
              >
                {group.items.map((skill) => (
                  <motion.div
                    key={skill.id}
                    whileHover={{ y: -3, scale: 1.015 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '13px 14px',
                      borderRadius: '14px',
                      background: 'var(--input-bg)',
                      border: '1px solid var(--border-subtle)',
                      transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-accent)';
                      e.currentTarget.style.boxShadow = '0 0 20px var(--accent-glow)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-subtle)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '11px',
                        background: 'var(--bg-glass-strong)',
                        border: '1px solid var(--border-glass)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <TechLogo id={skill.id} size={24} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--text-main)' }}>
                        {skill.name}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                        {skill.level}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
