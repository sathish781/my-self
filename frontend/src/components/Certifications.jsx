import React, { useState } from 'react';
import { Award, ShieldCheck, BadgeCheck, Trophy, Flame, Sparkles } from 'lucide-react';

const Certifications = () => {
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Certifications', 'Hackathons & Events'];

  const items = [
    // Certifications
    {
      type: 'Certifications',
      title: 'Programming in Java',
      issuer: 'NPTEL',
      date: '2025',
      badgeColor: '#38bdf8',
      description:
        'Certified in core Java programming concepts, object-oriented programming (OOP), data structures, and algorithmic problem solving.',
      skills: ['Java', 'OOP', 'Data Structures', 'Problem Solving'],
      icon: <BadgeCheck size={22} />,
    },
    {
      type: 'Certifications',
      title: 'React.js Web Development',
      issuer: 'Frontend Specialization',
      date: '2026',
      badgeColor: '#6366f1',
      description:
        'Mastered React.js fundamentals, component lifecycle, custom hooks, dynamic rendering, and modern web application development.',
      skills: ['React.js', 'Frontend Dev', 'Hooks', 'Web Architecture'],
      icon: <BadgeCheck size={22} />,
    },
    {
      type: 'Certifications',
      title: 'Cloud Computing Fundamentals',
      issuer: 'Cloud Technology Specialization',
      date: '2026',
      badgeColor: '#06b6d4',
      description:
        'Gained in-depth knowledge of cloud computing architecture, infrastructure fundamentals, virtualization, and cloud deployment models.',
      skills: ['Cloud Computing', 'Infrastructure', 'Deployment', 'Web Hosting'],
      icon: <BadgeCheck size={22} />,
    },

    // Hackathons & Achievements
    {
      type: 'Hackathons & Events',
      title: 'Adobe University Hackathon',
      issuer: 'Adobe / Unstop',
      date: '9 August 2026',
      badgeColor: '#f43f5e',
      description:
        'Participated in the prestigious Adobe University Hackathon, collaborating on technology-driven solutions and rapid product design.',
      skills: ['Hackathon', 'Collaborative Design', 'Problem Solving', 'Product Strategy'],
      icon: <Trophy size={22} />,
    },
    {
      type: 'Hackathons & Events',
      title: 'TENSOR’26 – 24 Hour National AI Hackathon',
      issuer: 'Dept of AIML & IEEE Student Branch, SRMIST',
      date: '16–17 August 2026',
      badgeColor: '#a855f7',
      description:
        'Represented Sri Shakthi Institute of Engineering and Technology in a intense 24-hour national-level AI hackathon building smart solution prototypes.',
      skills: ['AI & ML', '24-Hour Hackathon', 'IEEE SRM', 'Python & Flask'],
      icon: <Flame size={22} />,
    },
    {
      type: 'Hackathons & Events',
      title: 'JCT SDG Hackathon 2026',
      issuer: 'JCT College of Engineering and Technology (Autonomous)',
      date: '2026',
      badgeColor: '#10b981',
      description:
        'Participated in a regional hackathon focused on engineering technology-driven solutions aligned with United Nations Sustainable Development Goals.',
      skills: ['Sustainable Dev', 'Hackathon', 'AI Solutions', 'Social Impact'],
      icon: <Trophy size={22} />,
    },
    {
      type: 'Hackathons & Events',
      title: 'QuizOff 2026 – India’s Biggest AI Quiz',
      issuer: 'CampusCrew / Unstop',
      date: '19 July 2026',
      badgeColor: '#f59e0b',
      description:
        'Competed in India’s largest national AI quiz competition testing deep knowledge in artificial intelligence, machine learning, and emerging tech.',
      skills: ['Artificial Intelligence', 'AI & ML Concepts', 'National Competition'],
      icon: <Sparkles size={22} />,
    },
  ];

  const filteredItems =
    activeTab === 'All' ? items : items.filter((item) => item.type === activeTab);

  return (
    <section id="certifications">
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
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

        {/* Filter Tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '12px',
            marginBottom: '40px',
            flexWrap: 'wrap',
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '10px 24px',
                borderRadius: 'var(--radius-full)',
                border: activeTab === tab ? '1px solid #4f46e5' : '1px solid rgba(203, 213, 225, 0.8)',
                background:
                  activeTab === tab
                    ? 'linear-gradient(135deg, rgba(79, 70, 229, 0.15), rgba(8, 145, 178, 0.15))'
                    : 'rgba(255, 255, 255, 0.8)',
                color: activeTab === tab ? '#4f46e5' : '#334155',
                fontWeight: activeTab === tab ? 700 : 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
                boxShadow: activeTab === tab ? '0 4px 14px rgba(79, 70, 229, 0.2)' : '0 2px 8px rgba(15, 23, 42, 0.04)',
                transition: 'all 0.2s ease',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Certifications & Hackathons Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '28px',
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
                padding: '28px',
                position: 'relative',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '16px',
                  }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      background: `rgba(255, 255, 255, 0.9)`,
                      border: `2px solid ${item.badgeColor}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: item.badgeColor,
                      boxShadow: '0 4px 12px rgba(15, 23, 42, 0.06)',
                    }}
                  >
                    {item.icon}
                  </div>
                  <span
                    style={{
                      fontSize: '0.78rem',
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-full)',
                      background: 'rgba(241, 245, 249, 0.9)',
                      color: '#475569',
                      fontWeight: 600,
                      border: '1px solid rgba(203, 213, 225, 0.8)',
                    }}
                  >
                    {item.date}
                  </span>
                </div>

                <div
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    color: item.badgeColor,
                    marginBottom: '6px',
                  }}
                >
                  {item.type === 'Certifications' ? 'Verified Course' : 'National Event / Hackathon'}
                </div>

                <h3
                  style={{
                    fontSize: '1.2rem',
                    color: '#0f172a',
                    fontWeight: 800,
                    marginBottom: '6px',
                    lineHeight: 1.3,
                  }}
                >
                  {item.title}
                </h3>

                <div
                  style={{
                    fontSize: '0.9rem',
                    color: '#4f46e5',
                    fontWeight: 700,
                    marginBottom: '14px',
                  }}
                >
                  {item.issuer}
                </div>

                <p
                  style={{
                    fontSize: '0.875rem',
                    color: '#334155',
                    fontWeight: 500,
                    marginBottom: '20px',
                    lineHeight: 1.55,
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
                        padding: '3px 10px',
                        borderRadius: 'var(--radius-full)',
                        background: 'rgba(241, 245, 249, 0.9)',
                        border: '1px solid rgba(203, 213, 225, 0.8)',
                        color: '#1e293b',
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
