import React from 'react';
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: 'Bachelor of Engineering (B.E.) in Computer Science & Engineering',
      institution: 'Sri Shakthi Institute of Engineering and Technology',
      location: 'Coimbatore, Tamil Nadu',
      duration: '2024 - 2028',
      grade: 'CGPA: 7.69 / 10',
      description:
        'Currently pursuing B.E. in Computer Science and Engineering with a strong focus on full-stack application development, AI-powered solutions, object-oriented programming, and modern software engineering.',
      coursework: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming (Java/Python)',
        'Full Stack Web Development (MERN)',
        'Database Management Systems (DBMS)',
        'Computer Networks',
        'Operating Systems',
      ],
      achievements: [
        'Active Developer & Full-Stack Contributor',
        'Building Practical Applications & AI Solutions',
      ],
    },
    {
      degree: 'Higher Secondary Certificate (HSC - 12th)',
      institution: 'Namakkal Kongu Matric Higher Secondary School, Keerambur',
      location: 'Namakkal, Tamil Nadu',
      duration: '2024',
      grade: 'Percentage: 65.83%',
      description:
        'Completed Higher Secondary Education specializing in Science and Mathematics, laying strong analytical and logical problem-solving foundations.',
      coursework: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
      achievements: ['Completed HSC Board Examinations'],
    },
    {
      degree: 'Secondary School Leaving Certificate (SSLC - 10th)',
      institution: 'Namakkal Kongu Matric Higher Secondary School, Keerambur',
      location: 'Namakkal, Tamil Nadu',
      duration: '2022',
      grade: 'Percentage: 55.4%',
      description:
        'Completed Secondary Schooling with fundamental coursework in Mathematics, Science, and Language studies.',
      coursework: ['Mathematics', 'Science', 'Social Science', 'English', 'Tamil'],
      achievements: ['Successfully passed SSLC Board Exams'],
    },
  ];

  return (
    <section id="education">
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div className="section-title-badge">
            <GraduationCap size={14} />
            Academic Journey
          </div>
          <h2 className="section-heading">
            Education & <span className="gradient-text">Qualifications</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            My academic groundwork and formal computer science background that laid the foundation for my engineering career.
          </p>
        </div>

        {/* Timeline Container */}
        <div
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            position: 'relative',
            paddingLeft: '30px',
          }}
        >
          {/* Vertical Timeline Line */}
          <div
            style={{
              position: 'absolute',
              top: '10px',
              bottom: '10px',
              left: '7px',
              width: '2px',
              background: 'linear-gradient(180deg, #4f46e5 0%, #0891b2 50%, rgba(203, 213, 225, 0.5) 100%)',
            }}
          />

          {educationData.map((item, index) => (
            <div
              key={index}
              style={{
                position: 'relative',
                marginBottom: '40px',
              }}
            >
              {/* Timeline Dot Icon */}
              <div
                style={{
                  position: 'absolute',
                  left: '-30px',
                  top: '0',
                  transform: 'translateX(-50%)',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #4f46e5 0%, #0891b2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(79, 70, 229, 0.35)',
                  zIndex: 2,
                }}
              >
                <GraduationCap size={16} color="#ffffff" />
              </div>

              {/* Content Glass Card */}
              <div className="glass-card" style={{ padding: '32px' }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '12px',
                    marginBottom: '16px',
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: '1.35rem', color: '#0f172a', marginBottom: '6px', fontWeight: 800 }}>
                      {item.degree}
                    </h3>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: '16px',
                        fontSize: '0.9rem',
                        color: '#4f46e5',
                        fontWeight: 700,
                      }}
                    >
                      <span>{item.institution}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#64748b', fontWeight: 500 }}>
                        <MapPin size={14} /> {item.location}
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-end',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 14px',
                        borderRadius: 'var(--radius-full)',
                        background: 'rgba(241, 245, 249, 0.9)',
                        border: '1px solid rgba(203, 213, 225, 0.8)',
                        fontSize: '0.85rem',
                        color: '#334155',
                        fontWeight: 600,
                      }}
                    >
                      <Calendar size={14} /> {item.duration}
                    </span>
                    <span
                      style={{
                        fontSize: '0.8rem',
                        color: '#059669',
                        marginTop: '6px',
                        fontWeight: 800,
                      }}
                    >
                      {item.grade}
                    </span>
                  </div>
                </div>

                <p style={{ color: 'var(--text-muted)', marginBottom: '20px', lineHeight: 1.6 }}>
                  {item.description}
                </p>

                {/* Key Coursework Pills */}
                <div style={{ marginBottom: '20px' }}>
                  <div
                    style={{
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      color: 'var(--text-main)',
                      marginBottom: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <BookOpen size={16} color="#818cf8" /> Key Coursework:
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {item.coursework.map((course, cIdx) => (
                      <span
                        key={cIdx}
                        style={{
                          padding: '4px 12px',
                          borderRadius: '6px',
                          background: 'rgba(99, 102, 241, 0.1)',
                          border: '1px solid rgba(99, 102, 241, 0.2)',
                          fontSize: '0.8rem',
                          color: '#818cf8',
                        }}
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Achievements List */}
                {item.achievements && (
                  <div>
                    {item.achievements.map((ach, aIdx) => (
                      <div
                        key={aIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '0.875rem',
                          color: 'var(--text-muted)',
                        }}
                      >
                        <Award size={14} color="#f59e0b" /> {ach}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
