import React from 'react';
import { ExternalLink, Github, FolderGit2, Layers, Star, Code } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Smart Traffic Finder',
      category: 'Full-Stack & AI/ML Solution',
      description:
        'A smart route-finding system that analyzes real-time traffic, weather, road conditions, and route data to suggest optimal routes between locations.',
      tags: ['Python', 'Flask', 'MongoDB', 'Machine Learning', 'Leaflet', 'OSMnx', 'NetworkX'],
      github: 'https://github.com/sathish781',
      demo: '#',
      featured: true,
      highlights: [
        'Suggests suitable routes based on traffic and road conditions',
        'Considers weather and route-related data for intelligent planning',
        'Interactive map-based route visualization with Leaflet & OpenStreetMap',
      ],
    },
    {
      title: 'Smart Book Finder & Exchange Platform',
      category: 'Mobile & Full-Stack Application',
      description:
        'A student-focused mobile and web platform for finding, buying, selling, exchanging, donating, and reserving books within academic communities.',
      tags: ['React Native', 'Expo', 'Node.js', 'Express.js', 'MongoDB Atlas', 'REST API'],
      github: 'https://github.com/sathish781',
      demo: '#',
      featured: true,
      highlights: [
        'Find and exchange books through peer-to-peer student listings',
        'Supports buying, selling, donating, and reserving books',
        'Role-based management and real-time student communication',
      ],
    },
    {
      title: 'InfraSight AI',
      category: 'AI Solution & GIS Analytics',
      description:
        'An AI-powered urban infrastructure gap analysis platform that analyzes ward-level survey and geographic data to identify municipal infrastructure gaps.',
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Gemini AI', 'GIS/Maps', 'GeoJSON'],
      github: 'https://github.com/sathish781',
      demo: '#',
      featured: true,
      highlights: [
        'Identifies gaps in water, sanitation, electricity, roads, drainage & waste management',
        'Provides interactive ward maps and spatial infrastructure gap overlays',
        'Generates AI-assisted insights and priority intervention planning reports',
      ],
    },
    {
      title: 'Online Hostel Booking System',
      category: 'Full-Stack Web Application',
      description:
        'A comprehensive web-based hostel booking system for managing student profiles, hostels, room availability, and automated booking requests.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
      github: 'https://github.com/sathish781',
      demo: '#',
      featured: false,
      highlights: [
        'Student login, registration, and hostel room booking management',
        'Real-time room availability tracking and hostel administrator panel',
        'Complete CRUD database operations built with Express & MongoDB',
      ],
    },
  ];

  return (
    <section id="projects">
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div className="section-title-badge">
            <FolderGit2 size={14} />
            Featured Work
          </div>
          <h2 className="section-heading">
            Projects <span className="gradient-text">I've Built</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A showcase of web applications and full-stack software solutions engineered with passion, clean code, and user experience in mind.
          </p>
        </div>

        {/* Projects Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '32px',
          }}
        >
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {project.featured && (
                <div
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    background: 'rgba(79, 70, 229, 0.12)',
                    border: '1px solid rgba(79, 70, 229, 0.3)',
                    color: '#4f46e5',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    padding: '4px 12px',
                    borderRadius: 'var(--radius-full)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    boxShadow: '0 2px 8px rgba(79, 70, 229, 0.12)',
                  }}
                >
                  <Star size={12} fill="#4f46e5" /> Featured
                </div>
              )}

              <div>
                <span
                  style={{
                    fontSize: '0.85rem',
                    color: '#0891b2',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                  }}
                >
                  {project.category}
                </span>

                <h3
                  style={{
                    fontSize: '1.4rem',
                    marginTop: '8px',
                    marginBottom: '12px',
                    color: '#0f172a',
                    fontWeight: 800,
                  }}
                >
                  {project.title}
                </h3>

                <p
                  style={{
                    color: '#334155',
                    fontSize: '0.95rem',
                    marginBottom: '20px',
                    lineHeight: 1.6,
                    fontWeight: 500,
                  }}
                >
                  {project.description}
                </p>

                {/* Key Highlights */}
                <div style={{ marginBottom: '20px' }}>
                  {project.highlights.map((h, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        fontSize: '0.85rem',
                        color: '#1e293b',
                        fontWeight: 600,
                        marginBottom: '6px',
                      }}
                    >
                      <span style={{ color: '#059669', marginTop: '2px', fontWeight: 800 }}>✓</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Tech Tags */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    marginBottom: '24px',
                  }}
                >
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        padding: '4px 12px',
                        background: 'rgba(241, 245, 249, 0.9)',
                        border: '1px solid rgba(203, 213, 225, 0.8)',
                        borderRadius: '6px',
                        fontSize: '0.78rem',
                        color: '#1e293b',
                        fontWeight: 600,
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div style={{ display: 'flex', gap: '12px' }}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{
                      flex: 1,
                      padding: '10px 16px',
                      fontSize: '0.875rem',
                    }}
                  >
                    <Github size={16} /> Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                    style={{
                      flex: 1,
                      padding: '10px 16px',
                      fontSize: '0.875rem',
                    }}
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
