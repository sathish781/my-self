import React, { useState } from 'react';
import { Cpu, Code2, Database, Wrench, Layers } from 'lucide-react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Languages', 'Frontend', 'Backend & DB', 'Tools & Concepts'];

  const skillGroups = [
    {
      category: 'Languages',
      name: 'Java',
      icon: '☕',
      desc: 'Object-Oriented Programming, Data Structures, Algorithmic Logic',
    },
    {
      category: 'Languages',
      name: 'Python',
      icon: '🐍',
      desc: 'Problem Solving, Scripting, AI/ML Concepts & Data Handling',
    },
    {
      category: 'Languages',
      name: 'JavaScript (ES6+)',
      icon: '🟨',
      desc: 'Async/Await, Promises, Closures, DOM Operations, ES Modules',
    },
    {
      category: 'Frontend',
      name: 'React.js',
      icon: '⚛️',
      desc: 'Functional Components, Custom Hooks, State Management, Context API',
    },
    {
      category: 'Frontend',
      name: 'HTML5 & CSS3',
      icon: '🎨',
      desc: 'Semantic Markup, Flexbox, CSS Grid, Responsive Layouts',
    },
    {
      category: 'Frontend',
      name: 'Bootstrap',
      icon: '💜',
      desc: 'Responsive Grid Layouts, Utility Classes, UI Components',
    },
    {
      category: 'Backend & DB',
      name: 'Node.js',
      icon: '🟩',
      desc: 'Server-side Event-Driven Runtime, Modular Architecture',
    },
    {
      category: 'Backend & DB',
      name: 'Express.js',
      icon: '🚀',
      desc: 'REST API Controllers, Custom Middleware, Route Handlers',
    },
    {
      category: 'Backend & DB',
      name: 'RESTful APIs',
      icon: '🔗',
      desc: 'CRUD Endpoints, JSON Payloads, HTTP Status Codes & Validation',
    },
    {
      category: 'Backend & DB',
      name: 'MongoDB & Atlas',
      icon: '🍃',
      desc: 'NoSQL Schemas, Document Storage, Cloud Database Deployment',
    },
    {
      category: 'Backend & DB',
      name: 'MySQL',
      icon: '🐬',
      desc: 'Relational Database Management (DBMS), SQL Queries & Tables',
    },
    {
      category: 'Tools & Concepts',
      name: 'Git & GitHub',
      icon: '🐙',
      desc: 'Version Control, Code Repositories, Branching & Merging',
    },
    {
      category: 'Tools & Concepts',
      name: 'VS Code',
      icon: '💻',
      desc: 'Modern IDE Tooling, Debugging, Formatting, Code Extensions',
    },
    {
      category: 'Tools & Concepts',
      name: 'Postman',
      icon: '⚡',
      desc: 'API Endpoint Testing, Request Payloads, Environment Setup',
    },
    {
      category: 'Tools & Concepts',
      name: 'OOP & Data Structures',
      icon: '🧠',
      desc: 'Inheritance, Polymorphism, Abstraction, Arrays, Trees, Algorithms',
    },
  ];

  const filteredSkills =
    activeCategory === 'All'
      ? skillGroups
      : skillGroups.filter((s) => s.category === activeCategory);

  return (
    <section id="skills">
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div className="section-title-badge">
            <Cpu size={14} />
            My Skills
          </div>
          <h2 className="section-heading">
            Technical <span className="gradient-text">Toolkit & Capabilities</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A structured overview of software development languages, frameworks, databases, and core computer science tools.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '36px',
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '8px 18px',
                borderRadius: 'var(--radius-full)',
                border: activeCategory === cat ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                background: activeCategory === cat ? 'var(--primary-light)' : 'var(--bg-secondary)',
                color: activeCategory === cat ? 'var(--primary)' : 'var(--text-muted)',
                fontWeight: activeCategory === cat ? 700 : 600,
                fontSize: '0.875rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skill Cards Grid - Clean Badges without fake percentage bars */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '20px',
          }}
        >
          {filteredSkills.map((skill, index) => (
            <div key={index} className="glass-card" style={{ padding: '20px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '10px',
                }}
              >
                <span style={{ fontSize: '1.4rem' }}>{skill.icon}</span>
                <div>
                  <h3 style={{ fontSize: '1.05rem', color: 'var(--text-main)', fontWeight: 700 }}>
                    {skill.name}
                  </h3>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--text-dim)',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                    }}
                  >
                    {skill.category}
                  </span>
                </div>
              </div>

              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500, lineHeight: 1.5 }}>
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
