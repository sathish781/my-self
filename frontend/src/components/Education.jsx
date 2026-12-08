import React from 'react';
import { GraduationCap, Calendar, MapPin, Award, BookOpen, Compass } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: 'Bachelor of Engineering (B.E.) in Computer Science & Engineering',
      institution: 'Sri Shakthi Institute of Engineering and Technology',
      location: 'Coimbatore, Tamil Nadu',
      duration: '2024 - 2028',
      grade: 'CGPA: 7.69 / 10',
      description:
        'Currently pursuing B.E. in Computer Science and Engineering with a focus on full-stack web applications, AI-powered tools, object-oriented programming, and core database systems.',
      coursework: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming (Java/Python)',
        'Full Stack Web Development (MERN)',
        'Database Management Systems (DBMS)',
        'Computer Networks',
        'Operating Systems',
      ],
      achievements: [
        'Active Full-Stack Developer & Contributor',
        'Building Practical GIS & AI Web Platforms',
      ],
    },
    {
      degree: 'Higher Secondary Certificate (HSC - 12th)',
      institution: 'Namakkal Kongu Matric Higher Secondary School',
      location: 'Keerambur, Namakkal, Tamil Nadu',
      duration: '2024',
      grade: 'Percentage: 65.83%',
      description:
        'Completed Higher Secondary Education specializing in Science and Mathematics, building logical problem-solving foundations.',
      coursework: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
      achievements: ['Completed HSC Board Examinations'],
    },
    {
      degree: 'Secondary School Leaving Certificate (SSLC - 10th)',
      institution: 'Namakkal Kongu Matric Higher Secondary School',
      location: 'Keerambur, Namakkal, Tamil Nadu',
      duration: '2022',
      grade: 'Percentage: 55.4%',
      description:
        'Completed Secondary Schooling with fundamental coursework in Mathematics, Science, and Language studies.',
      coursework: ['Mathematics', 'Science', 'Social Science', 'English', 'Tamil'],
      achievements: ['Passed SSLC Board Examinations'],
    },
  ];

  const journeyMilestones = [
    { year: '2022', title: 'Secondary Education Complete', detail: 'Foundational studies in Science & Mathematics' },
    { year: '2024', title: 'Admitted to B.E. Computer Science', detail: 'Started engineering at Sri Shakthi Inst of Eng & Tech' },
    { year: '2025', title: 'NPTEL Java & Web Dev Mastery', detail: 'Certified in Java OOP & modern web stack' },
    { year: '2026', title: 'National Hackathons & AI Apps', detail: 'Competed in TENSOR’26, Adobe Hackathon & built InfraSight AI' },
  ];

  return (
    <section id="education">
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="section-title-badge">
            <GraduationCap size={14} />
            Academic Journey & Development
          </div>
          <h2 className="section-heading">
            Education & <span className="gradient-text">Development Timeline</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            My academic groundwork in Computer Science and Engineering alongside my software development journey.
          </p>
        </div>

        {/* Development Journey Milestones */}
        <div style={{ marginBottom: '50px' }}>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Compass size={18} color="var(--accent-terracotta)" /> Development Journey Milestones:
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            {journeyMilestones.map((m, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '18px' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--accent-terracotta)', background: 'var(--accent-terracotta-light)', padding: '2px 8px', borderRadius: '4px' }}>
                  {m.year}
                </span>
                <h4 style={{ fontSize: '0.95rem', color: 'var(--text-main)', marginTop: '8px', marginBottom: '4px' }}>
                  {m.title}
                </h4>
                <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>{m.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Container */}
        <div
          style={{
            maxWidth: '860px',
            margin: '0 auto',
            position: 'relative',
            paddingLeft: '28px',
          }}
        >
          {/* Timeline Line */}
          <div
            style={{
              position: 'absolute',
              top: '10px',
              bottom: '10px',
              left: '6px',
              width: '2px',
              background: 'var(--border-color)',
            }}
          />

          {educationData.map((item, index) => (
            <div
              key={index}
              style={{
                position: 'relative',
                marginBottom: '32px',
              }}
            >
              {/* Dot */}
              <div
                style={{
                  position: 'absolute',
                  left: '-28px',
                  top: '4px',
                  transform: 'translateX(-50%)',
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: 'var(--text-main)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--bg-primary)',
                  boxShadow: 'var(--shadow-sm)',
                  zIndex: 2,
                }}
              >
                <GraduationCap size={14} />
              </div>

              {/* Card */}
              <div className="glass-card">
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '12px',
                    marginBottom: '14px',
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)', marginBottom: '4px', fontWeight: 800 }}>
                      {item.degree}
                    </h3>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: '14px',
                        fontSize: '0.875rem',
                        color: 'var(--accent-terracotta)',
                        fontWeight: 700,
                      }}
                    >
                      <span>{item.institution}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-dim)', fontWeight: 500 }}>
                        <MapPin size={13} /> {item.location}
                      </span>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-full)',
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)',
                        fontWeight: 600,
                      }}
                    >
                      <Calendar size={13} /> {item.duration}
                    </span>
                    <div
                      style={{
                        fontSize: '0.8rem',
                        color: 'var(--accent-green)',
                        marginTop: '4px',
                        fontWeight: 800,
                      }}
                    >
                      {item.grade}
                    </div>
                  </div>
                </div>

                <p style={{ color: 'var(--text-muted)', marginBottom: '16px', lineHeight: 1.55, fontSize: '0.925rem' }}>
                  {item.description}
                </p>

                {/* Coursework */}
                <div style={{ marginBottom: '14px' }}>
                  <div
                    style={{
                      fontSize: '0.825rem',
                      fontWeight: 700,
                      color: 'var(--text-main)',
                      marginBottom: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <BookOpen size={14} color="var(--accent-green)" /> Core Coursework:
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {item.coursework.map((course, cIdx) => (
                      <span
                        key={cIdx}
                        style={{
                          padding: '3px 10px',
                          borderRadius: '6px',
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--border-color)',
                          fontSize: '0.78rem',
                          color: 'var(--text-muted)',
                          fontWeight: 500,
                        }}
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
