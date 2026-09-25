import React from 'react';
import { User, Server, Layout, Database, Terminal, Cpu, Award } from 'lucide-react';

const About = () => {
  const pillars = [
    {
      icon: <Layout size={24} color="#38bdf8" />,
      title: 'Frontend Development',
      description: 'Crafting responsive, high-performance user interfaces using React, HTML5, modern CSS, and component-based design systems.',
    },
    {
      icon: <Server size={24} color="#818cf8" />,
      title: 'Backend Engineering',
      description: 'Designing scalable Node.js & Express RESTful APIs with robust routing, validation, middleware, and secure data handling.',
    },
    {
      icon: <Database size={24} color="#c084fc" />,
      title: 'Database Architecture',
      description: 'Structuring MongoDB databases with Mongoose schemas, optimizing query performance, and ensuring reliable data persistence.',
    },
    {
      icon: <Cpu size={24} color="#34d399" />,
      title: 'Full Stack Integration',
      description: 'Connecting seamless client-server workflows, handling state management, API requests, and end-to-end user features.',
    },
  ];

  return (
    <section id="about" style={{ position: 'relative' }}>
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div className="section-title-badge">
            <User size={14} />
            About Me
          </div>
          <h2 className="section-heading">
            Passionate About Creating <span className="gradient-text">Impactful Web Solutions</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A glimpse into my background, development philosophy, and what drives my passion for engineering modern web applications.
          </p>
        </div>

        {/* Bio Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px',
            alignItems: 'center',
            marginBottom: '60px',
          }}
        >
          {/* Bio Text */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', color: '#0f172a' }}>
              Hello! I'm Sathish
            </h3>
            <p style={{ color: '#334155', marginBottom: '16px', lineHeight: 1.7, fontWeight: 500 }}>
              I am a dedicated Software Developer with a strong foundation in full-stack web development. My primary technical stack includes React.js on the frontend, Node.js and Express.js on the backend, and MongoDB for data management.
            </p>
            <p style={{ color: '#334155', marginBottom: '16px', lineHeight: 1.7, fontWeight: 500 }}>
              I take pride in transforming complex business ideas and user requirements into slick, efficient, and user-friendly digital experiences. Whether building full-stack dynamic platforms, REST APIs, or responsive user interfaces, I focus on clean code and robust system performance.
            </p>
            <div
              style={{
                display: 'flex',
                gap: '20px',
                marginTop: '24px',
                paddingTop: '20px',
                borderTop: '1px solid rgba(226, 232, 240, 0.8)',
              }}
            >
              <div>
                <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>Degree & College</div>
                <div style={{ fontWeight: 800, color: '#0f172a' }}>B.E. CSE (2024–2028)</div>
                <div style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 500 }}>Sri Shakthi Inst of Eng & Tech</div>
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>Current CGPA</div>
                <div style={{ fontWeight: 800, color: '#4f46e5' }}>7.69 / 10</div>
              </div>
            </div>
          </div>

          {/* Core Focus Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: 'rgba(79, 70, 229, 0.08)',
                    border: '1px solid rgba(79, 70, 229, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {pillar.icon}
                </div>
                <h4 style={{ fontSize: '1.05rem', color: '#0f172a' }}>{pillar.title}</h4>
                <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.5, fontWeight: 500 }}>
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
