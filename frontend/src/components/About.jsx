import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Code2, GraduationCap, MapPin, Sparkles, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const About = () => {
  const interests = [
    {
      icon: <Code2 size={18} color="var(--accent)" />,
      title: 'Web Development',
      desc: 'Designing responsive React interfaces, clean component architectures, and scalable Node.js + Express REST APIs.',
    },
    {
      icon: <BrainCircuit size={18} color="var(--accent)" />,
      title: 'Artificial Intelligence',
      desc: 'Integrating multi-model AI workflows, geospatial analytics, and intelligent route prediction systems.',
    },
    {
      icon: <Sparkles size={18} color="var(--accent)" />,
      title: 'Software Engineering',
      desc: 'Applying OOP, data structures, and database modeling across MongoDB and MySQL for reliable production apps.',
    },
  ];

  return (
    <section id="about" className="section-wrap">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          style={{ marginBottom: '40px' }}
        >
          <div className="section-kicker">
            <User size={14} />
            About Me
          </div>
          <h2 className="section-title">
            Building With <span className="text-neon">Precision & Purpose</span>
          </h2>
          <p className="section-desc">
            A closer look at my engineering mindset, academic foundation, and the domains I love exploring.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="bento-about-grid">
          {/* Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-panel glass-panel-hover bento-col-7"
            style={{ padding: '30px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '20px' }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '18px' }}>
                <img
                  src={PROFILE.photo}
                  alt="Sathish Kumar profile thumbnail"
                  loading="lazy"
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '16px',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    border: '1px solid var(--border-accent)',
                    boxShadow: '0 0 18px var(--accent-glow)',
                  }}
                />
                <div>
                  <h3 className="font-display" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
                    {PROFILE.fullName}
                  </h3>
                  <p className="font-mono" style={{ fontSize: '0.82rem', color: 'var(--accent)', fontWeight: 600 }}>
                    {PROFILE.role}
                  </p>
                </div>
              </div>

              <p style={{ color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '14px', fontSize: '0.97rem' }}>
                I am a passionate Computer Science & Engineering student and Full Stack Developer focused on turning
                complex real-world problems into fast, intuitive digital products. From AI-assisted geospatial mapping
                to full-stack MERN applications, I enjoy owning the entire lifecycle from database schema to UI polish.
              </p>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.75, fontSize: '0.97rem' }}>
                I actively sharpen my problem-solving through hackathons, national technical events, and hands-on
                product engineering.
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                paddingTop: '16px',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  fontSize: '0.84rem',
                  color: 'var(--text-main)',
                  fontWeight: 600,
                }}
              >
                <MapPin size={15} color="var(--accent)" />
                {PROFILE.location}
              </span>
            </div>
          </motion.div>

          {/* Education Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-panel glass-panel-hover bento-col-5"
            style={{
              padding: '30px',
              borderColor: 'var(--border-accent)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '20px',
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: 'var(--accent)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '14px',
                }}
              >
                <GraduationCap size={17} />
                Academic Profile
              </div>

              <h3 className="font-display" style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px' }}>
                {PROFILE.degree}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', fontWeight: 500, marginBottom: '18px' }}>
                {PROFILE.college}
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
              }}
            >
              <div
                style={{
                  padding: '14px',
                  borderRadius: '14px',
                  background: 'var(--input-bg)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 600 }}>Duration</div>
                <div className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: '4px' }}>
                  {PROFILE.duration}
                </div>
              </div>
              <div
                style={{
                  padding: '14px',
                  borderRadius: '14px',
                  background: 'var(--accent-soft)',
                  border: '1px solid var(--border-accent)',
                }}
              >
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Current CGPA</div>
                <div className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--accent)', marginTop: '4px' }}>
                  {PROFILE.cgpa}
                </div>
              </div>
            </div>
          </motion.div>

          {/* 3 Interest Bento Cards */}
          {interests.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.1 + idx * 0.06 }}
              className="glass-panel glass-panel-hover bento-col-4"
              style={{ padding: '24px' }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  background: 'var(--accent-soft)',
                  border: '1px solid var(--border-accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '14px',
                }}
              >
                {item.icon}
              </div>
              <h4 className="font-display" style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '8px' }}>
                {item.title}
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
