import React, { useState } from 'react';
import { Code2, Cpu, Database, Wrench, Layers, Terminal } from 'lucide-react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Languages', 'Frontend', 'Backend & DB', 'Tools & Concepts'];

  const skillGroups = [
    {
      category: 'Languages',
      name: 'Java',
      level: 88,
      icon: '☕',
      desc: 'Object-Oriented Programming, Data Structures, Logic Building',
    },
    {
      category: 'Languages',
      name: 'Python',
      level: 85,
      icon: '🐍',
      desc: 'Problem Solving, Scripting, Data Manipulation & Logic',
    },
    {
      category: 'Languages',
      name: 'JavaScript (ES6+)',
      level: 90,
      icon: '🟨',
      desc: 'Async/Await, Promises, Closures, DOM Manipulation, Modules',
    },
    {
      category: 'Frontend',
      name: 'React.js',
      level: 88,
      icon: '⚛️',
      desc: 'Hooks, Component Lifecycle, State Management, Context API',
    },
    {
      category: 'Frontend',
      name: 'HTML5 & CSS3',
      level: 92,
      icon: '🎨',
      desc: 'Semantic Markup, Flexbox, CSS Grid, Responsive Web Design',
    },
    {
      category: 'Frontend',
      name: 'Bootstrap',
      level: 86,
      icon: '💜',
      desc: 'Responsive Grid Layouts, Utility Classes, Rapid UI Components',
    },
    {
      category: 'Backend & DB',
      name: 'Node.js',
      level: 86,
      icon: '🟩',
      desc: 'Server-side Runtime, Modular Architecture, Event-driven I/O',
    },
    {
      category: 'Backend & DB',
      name: 'Express.js',
      level: 88,
      icon: '🚀',
      desc: 'REST API Controllers, Custom Middleware, Route Handlers',
    },
    {
      category: 'Backend & DB',
      name: 'RESTful APIs',
      level: 90,
      icon: '🔗',
      desc: 'CRUD Operations, JSON Formatting, HTTP Status Codes',
    },
    {
      category: 'Backend & DB',
      name: 'MongoDB & Atlas',
      level: 85,
      icon: '🍃',
      desc: 'NoSQL Schemas, Document Storage, Cloud Database Deployment',
    },
    {
      category: 'Backend & DB',
      name: 'MySQL',
      level: 82,
      icon: '🐬',
      desc: 'Relational Database Management (DBMS), SQL Queries & Tables',
    },
    {
      category: 'Tools & Concepts',
      name: 'Git & GitHub',
      level: 90,
      icon: '🐙',
      desc: 'Version Control, Code Repositories, Branching & Merging',
    },
    {
      category: 'Tools & Concepts',
      name: 'VS Code & WebStorm',
      level: 92,
      icon: '💻',
      desc: 'Modern IDE Tooling, Debugging Tools, Code Formatting',
    },
    {
      category: 'Tools & Concepts',
      name: 'Postman',
      level: 88,
      icon: '⚡',
      desc: 'API Endpoint Testing, Request Payloads, Environment Setup',
    },
    {
      category: 'Tools & Concepts',
      name: 'OOP & Data Structures',
      level: 85,
      icon: '🧠',
      desc: 'Inheritance, Polymorphism, Abstraction, Arrays, Logic Trees',
    },
  ];

  const filteredSkills =
    activeCategory === 'All'
      ? skillGroups
      : skillGroups.filter((s) => s.category === activeCategory);

  return (
    <section id="skills">
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="section-title-badge">
            <Cpu size={14} />
            My Skills
          </div>
          <h2 className="section-heading">
            Technical <span className="gradient-text">Proficiency & Toolkit</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A comprehensive overview of technologies, frameworks, and developer tools I utilize to craft modern digital experiences.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '40px',
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '10px 22px',
                borderRadius: 'var(--radius-full)',
                border: activeCategory === cat ? '1px solid #4f46e5' : '1px solid rgba(203, 213, 225, 0.8)',
                background: activeCategory === cat ? 'linear-gradient(135deg, rgba(79, 70, 229, 0.15), rgba(8, 145, 178, 0.15))' : 'rgba(255, 255, 255, 0.8)',
                color: activeCategory === cat ? '#4f46e5' : '#334155',
                fontWeight: activeCategory === cat ? 700 : 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
                boxShadow: activeCategory === cat ? '0 4px 14px rgba(79, 70, 229, 0.2)' : '0 2px 8px rgba(15, 23, 42, 0.04)',
                transition: 'all 0.2s ease',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skill Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px',
          }}
        >
          {filteredSkills.map((skill, index) => (
            <div key={index} className="glass-card" style={{ padding: '24px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '1.5rem' }}>{skill.icon}</span>
                  <h3 style={{ fontSize: '1.1rem', color: '#0f172a', fontWeight: 800 }}>{skill.name}</h3>
                </div>
                <span
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 800,
                    color: '#4f46e5',
                  }}
                >
                  {skill.level}%
                </span>
              </div>

              {/* Progress Bar */}
              <div
                style={{
                  width: '100%',
                  height: '8px',
                  borderRadius: '4px',
                  background: 'rgba(226, 232, 240, 0.8)',
                  overflow: 'hidden',
                  marginBottom: '12px',
                }}
              >
                <div
                  style={{
                    width: `${skill.level}%`,
                    height: '100%',
                    borderRadius: '4px',
                    background: 'linear-gradient(90deg, #4f46e5 0%, #0891b2 100%)',
                    transition: 'width 1s ease-in-out',
                  }}
                />
              </div>

              <p style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 500, lineHeight: 1.5 }}>
                {skill.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
