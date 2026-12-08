import React from 'react';
import { User, Server, Layout, Database, Cpu } from 'lucide-react';

const About = () => {
  const pillars = [
    {
      icon: <Layout size={22} color="var(--secondary)" />,
      title: 'Frontend Development',
      description: 'Crafting responsive user interfaces using React, HTML5, CSS Grid, and modular design systems.',
    },
    {
      icon: <Server size={22} color="var(--primary)" />,
      title: 'Backend Engineering',
      description: 'Building Node.js & Express RESTful APIs with route handling, middleware, and validation.',
    },
    {
      icon: <Database size={22} color="var(--accent)" />,
      title: 'Database Architecture',
      description: 'Structuring MongoDB databases with Mongoose schemas and performing clean CRUD operations.',
    },
    {
      icon: <Cpu size={22} color="var(--success)" />,
      title: 'Full Stack Integration',
      description: 'Connecting seamless client-server workflows, state management, and end-to-end features.',
    },
  ];

  return (
    <section id="about">
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="section-title-badge">
            <User size={14} />
            About Me
          </div>
          <h2 className="section-heading">
            Passionate About Creating <span className="gradient-text">Impactful Web Solutions</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A glimpse into my background, academic groundwork, and technical pillars.
          </p>
        </div>

        {/* Bio Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px',
            alignItems: 'center',
          }}
        >
          {/* Bio Text */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.35rem', marginBottom: '14px', color: 'var(--text-main)' }}>
              Hello! I'm Sathish
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '14px', lineHeight: 1.6, fontWeight: 500, fontSize: '0.975rem' }}>
              I am a dedicated Software Developer with a strong foundation in full-stack web development. My primary technical stack includes React.js on the frontend, Node.js and Express.js on the backend, and MongoDB for data management.
            </p>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px', lineHeight: 1.6, fontWeight: 500, fontSize: '0.975rem' }}>
              I take pride in transforming user requirements into slick, efficient, and user-friendly digital experiences. Whether building full-stack dynamic platforms, REST APIs, or responsive user interfaces, I focus on clean code and robust performance.
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '20px',
                paddingTop: '16px',
                borderTop: '1px solid var(--border-color)',
              }}
            >
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: 600 }}>Degree & Institution</div>
                <div style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '0.95rem' }}>B.E. CSE (2024–2028)</div>
                <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>Sri Shakthi Inst of Eng & Tech</div>
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: 600 }}>Current CGPA</div>
                <div style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '0.95rem' }}>7.69 / 10</div>
              </div>
            </div>
          </div>

          {/* Pillars Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="glass-card"
                style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {pillar.icon}
                </div>
                <h4 style={{ fontSize: '1rem', color: 'var(--text-main)' }}>{pillar.title}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, fontWeight: 500 }}>
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
