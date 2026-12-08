import React, { useState } from 'react';
import { Award, ShieldCheck, BadgeCheck, Trophy, Flame, Sparkles } from 'lucide-react';

const Certifications = () => {
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Certifications', 'Hackathons & Achievements'];

  const items = [
    // Certifications
    {
      type: 'Certifications',
      title: 'Programming in Java',
      issuer: 'NPTEL Certification',
      date: '2025',
      description:
        'Certified in core Java programming concepts, object-oriented programming (OOP), data structures, and algorithmic logic.',
      skills: ['Java', 'OOP', 'Data Structures', 'Algorithmic Problem Solving'],
      icon: <BadgeCheck size={20} />,
    },
    {
      type: 'Certifications',
      title: 'React.js Web Development',
      issuer: 'Frontend Specialization',
      date: '2026',
      description:
        'Mastered React.js fundamentals, component architecture, custom hooks, dynamic rendering, and responsive UI design.',
      skills: ['React.js', 'Frontend Architecture', 'Hooks', 'Responsive Web'],
      icon: <BadgeCheck size={20} />,
    },
    {
      type: 'Certifications',
      title: 'Cloud Computing Fundamentals',
      issuer: 'Cloud Technology Specialization',
      date: '2026',
      description:
        'Gained in-depth knowledge of cloud architecture, infrastructure fundamentals, web hosting, and cloud deployment models.',
      skills: ['Cloud Architecture', 'Web Hosting', 'Infrastructure', 'Deployment'],
      icon: <BadgeCheck size={20} />,
    },

    // Hackathons & Achievements
    {
      type: 'Hackathons & Achievements',
      title: 'Adobe University Hackathon',
      issuer: 'Adobe / Unstop',
      date: '9 August 2026',
      description:
        'Participated in the prestigious Adobe University Hackathon, collaborating on tech-driven solutions and rapid application design.',
      skills: ['National Competition', 'Product Strategy', 'Problem Solving'],
      icon: <Trophy size={20} />,
    },
    {
      type: 'Hackathons & Achievements',
      title: 'TENSOR’26 – 24 Hour National AI Hackathon',
      issuer: 'Dept of AIML & IEEE Student Branch, SRMIST',
      date: '16–17 August 2026',
      description:
        'Represented Sri Shakthi Institute of Engineering and Technology in an intense 24-hour national AI hackathon building AI prototypes.',
      skills: ['AI & ML', '24-Hour Hackathon', 'IEEE SRM', 'Python & Flask'],
      icon: <Flame size={20} />,
    },
    {
      type: 'Hackathons & Achievements',
      title: 'JCT SDG Hackathon 2026',
      issuer: 'JCT College of Engineering and Technology',
      date: '2026',
      description:
        'Competed in a regional hackathon focused on engineering technology-driven solutions aligned with Sustainable Development Goals.',
      skills: ['Sustainable AI', 'Hackathon Prototype', 'Social Impact'],
      icon: <Trophy size={20} />,
    },
    {
      type: 'Hackathons & Achievements',
      title: 'QuizOff 2026 – India’s Biggest AI Quiz',
      issuer: 'CampusCrew / Unstop',
      date: '19 July 2026',
      description:
        'Competed in India’s largest national AI quiz competition testing deep knowledge in artificial intelligence and machine learning.',
      skills: ['Artificial Intelligence', 'Machine Learning', 'National Event'],
      icon: <Sparkles size={20} />,
    },
  ];

  const filteredItems =
    activeTab === 'All' ? items : items.filter((item) => item.type === activeTab);

  return (
    <section id="certifications">
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div className="section-title-badge">
            <ShieldCheck size={14} />
            Credentials & Achievements
          </div>
          <h2 className="section-heading">
            Certifications & <span className="gradient-text">Hackathons</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A record of formal certifications, competitive hackathons, and national tech events I have participated in.
          </p>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '8px',
            marginBottom: '36px',
            flexWrap: 'wrap',
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '8px 20px',
                borderRadius: 'var(--radius-full)',
                border: activeTab === tab ? '1px solid var(--accent-terracotta)' : '1px solid var(--border-color)',
                background: activeTab === tab ? 'var(--accent-terracotta-light)' : 'var(--bg-secondary)',
                color: activeTab === tab ? 'var(--accent-terracotta)' : 'var(--text-muted)',
                fontWeight: activeTab === tab ? 700 : 600,
                fontSize: '0.875rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px',
          }}
        >
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '24px',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '14px',
                  }}
                >
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: item.type === 'Certifications' ? 'var(--accent-green)' : 'var(--accent-terracotta)',
                    }}
                  >
                    {item.icon}
                  </div>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      padding: '3px 8px',
                      borderRadius: 'var(--radius-full)',
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-dim)',
                      fontWeight: 600,
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    {item.date}
                  </span>
                </div>

                <div
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    color: item.type === 'Certifications' ? 'var(--accent-green)' : 'var(--accent-terracotta)',
                    marginBottom: '4px',
                  }}
                >
                  {item.type}
                </div>

                <h3
                  style={{
                    fontSize: '1.15rem',
                    color: 'var(--text-main)',
                    fontWeight: 700,
                    marginBottom: '4px',
                  }}
                >
                  {item.title}
                </h3>

                <div
                  style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-muted)',
                    fontWeight: 600,
                    marginBottom: '12px',
                  }}
                >
                  {item.issuer}
                </div>

                <p
                  style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-muted)',
                    fontWeight: 500,
                    marginBottom: '18px',
                    lineHeight: 1.5,
                  }}
                >
                  {item.description}
                </p>
              </div>

              <div>
                {/* Skills tags */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '6px',
                  }}
                >
                  {item.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      style={{
                        fontSize: '0.75rem',
                        padding: '3px 8px',
                        borderRadius: 'var(--radius-full)',
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        color: 'var(--text-main)',
                        fontWeight: 600,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
