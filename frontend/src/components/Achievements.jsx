import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Rocket, Sparkles, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

const ICONS = [Trophy, Flame, Rocket, Sparkles];

const Achievements = () => {
  return (
    <section id="achievements" className="section-wrap">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          style={{ marginBottom: '40px' }}
        >
          <div className="section-kicker">
            <Trophy size={14} />
            Achievements
          </div>
          <h2 className="section-title">
            Hackathons & <span className="text-neon">Milestones</span>
          </h2>
          <p className="section-desc">
            Competitive engineering, rapid prototyping, and continuous technical growth beyond the classroom.
          </p>
        </motion.div>

        <div className="achievements-bento">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const colClass = idx === 0 || idx === 3 ? 'bento-col-7' : 'bento-col-5';
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`glass-panel glass-panel-hover ${colClass}`}
                style={{
                  padding: '26px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '6px 12px',
                      borderRadius: '999px',
                      background: 'var(--accent-soft)',
                      border: '1px solid var(--border-accent)',
                      color: 'var(--accent)',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                    }}
                  >
                    <Icon size={14} />
                    {item.tag}
                  </div>
                  <span className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--text-dim)', fontWeight: 700 }}>
                    {item.metric}
                  </span>
                </div>

                <div>
                  <h3 className="font-display" style={{ fontSize: '1.22rem', fontWeight: 700, marginBottom: '8px' }}>
                    {item.title}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.65 }}>
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
