import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, FolderGit2, Star, Search, Heart, Eye } from 'lucide-react';
import ProjectModal from './ProjectModal';

const Projects = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [likes, setLikes] = useState({
    'Smart Traffic Finder': 19,
    'Smart Book Finder & Exchange Platform': 24,
    'InfraSight AI': 31,
    'Online Hostel Booking System': 15,
  });
  const [selectedProject, setSelectedProject] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    // Fetch live project likes from backend API
    const fetchLikes = async () => {
      try {
        const res = await fetch(`${API_URL}/projects/likes`);
        const data = await res.json();
        if (res.ok && data.success && data.data) {
          setLikes(data.data);
        }
      } catch (err) {
        console.warn('Backend connection notice for project likes:', err.message);
      }
    };

    fetchLikes();
  }, [API_URL]);

  const handleLike = async (title) => {
    // Optimistic UI update
    setLikes((prev) => ({
      ...prev,
      [title]: (prev[title] || 0) + 1,
    }));

    try {
      await fetch(`${API_URL}/projects/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
    } catch (err) {
      console.warn('Backend like sync notice:', err.message);
    }
  };

  const projects = [
    {
      title: 'Smart Traffic Finder',
      category: 'AI & ML Solution',
      description:
        'A smart route-finding system that analyzes real-time traffic, weather, road conditions, and route data to suggest optimal routes between locations.',
      tags: ['Python', 'Flask', 'MongoDB', 'Machine Learning', 'Leaflet', 'OSMnx', 'NetworkX'],
      github: 'https://github.com/sathish781',
      demo: '#',
      featured: true,
      highlights: [
        'Suggests optimal routes considering real-time traffic and road conditions',
        'Integrates weather and route analytics for intelligent path planning',
        'Interactive map visualization with Leaflet & OpenStreetMap layers',
      ],
    },
    {
      title: 'Smart Book Finder & Exchange Platform',
      category: 'Mobile & Full-Stack',
      description:
        'A student-focused mobile and web platform for finding, buying, selling, exchanging, donating, and reserving books within academic communities.',
      tags: ['React Native', 'Expo', 'Node.js', 'Express.js', 'MongoDB Atlas', 'REST API'],
      github: 'https://github.com/sathish781',
      demo: '#',
      featured: true,
      highlights: [
        'Peer-to-peer student book exchange and listing catalog',
        'Supports buying, selling, donating, and instant book reservation',
        'Role-based admin management and student communication portal',
      ],
    },
    {
      title: 'InfraSight AI',
      category: 'AI & ML Solution',
      description:
        'An AI-powered urban infrastructure gap analysis platform that analyzes ward-level survey and geographic data to identify municipal infrastructure gaps.',
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Gemini AI', 'GIS/Maps', 'GeoJSON'],
      github: 'https://github.com/sathish781',
      demo: '#',
      featured: true,
      highlights: [
        'Identifies gaps in water, sanitation, electricity, roads & waste management',
        'Provides interactive ward maps and spatial infrastructure gap overlays',
        'Generates AI-assisted priority intervention planning reports',
      ],
    },
    {
      title: 'Online Hostel Booking System',
      category: 'Full-Stack Web App',
      description:
        'A comprehensive web-based hostel booking system for managing student profiles, hostels, room availability, and automated booking requests.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
      github: 'https://github.com/sathish781',
      demo: '#',
      featured: false,
      highlights: [
        'Student login, registration, and room allocation workflow',
        'Real-time room availability tracking and admin dashboard',
        'Complete CRUD database operations built with Express & MongoDB',
      ],
    },
  ];

  const categories = ['All', 'AI & ML Solution', 'Full-Stack Web App', 'Mobile & Full-Stack'];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      selectedCategory === 'All' || project.category.includes(selectedCategory) || (selectedCategory === 'Full-Stack Web App' && project.category.includes('Full-Stack'));
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects">
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="section-title-badge">
            <FolderGit2 size={14} />
            Featured Work
          </div>
          <h2 className="section-heading">
            Projects <span className="gradient-text">I've Built</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A showcase of web applications, AI tools, and full-stack software solutions engineered with clean code and user experience in mind.
          </p>
        </div>

        {/* Controls: Search Bar & Category Filter Pills */}
        <div
          style={{
            maxWidth: '850px',
            margin: '0 auto 48px auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            alignItems: 'center',
          }}
        >
          {/* Search Bar */}
          <div
            style={{
              width: '100%',
              maxWidth: '520px',
              position: 'relative',
            }}
          >
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#64748b',
              }}
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by tech stack (e.g. React, Python, MongoDB, AI)..."
              style={{
                width: '100%',
                padding: '12px 16px 12px 46px',
                borderRadius: '9999px',
                background: 'rgba(255, 255, 255, 0.85)',
                border: '1px solid rgba(203, 213, 225, 0.9)',
                fontSize: '0.925rem',
                color: '#0f172a',
                outline: 'none',
                boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
                fontWeight: 500,
              }}
            />
          </div>

          {/* Category Filter Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '8px 20px',
                  borderRadius: '9999px',
                  border: selectedCategory === cat ? '1px solid #4f46e5' : '1px solid rgba(203, 213, 225, 0.8)',
                  background: selectedCategory === cat ? 'linear-gradient(135deg, rgba(79, 70, 229, 0.15), rgba(8, 145, 178, 0.15))' : 'rgba(255, 255, 255, 0.8)',
                  color: selectedCategory === cat ? '#4f46e5' : '#334155',
                  fontWeight: selectedCategory === cat ? 700 : 600,
                  fontSize: '0.875rem',
                  cursor: 'pointer',
                  boxShadow: selectedCategory === cat ? '0 4px 12px rgba(79, 70, 229, 0.2)' : 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
            gap: '32px',
          }}
        >
          {filteredProjects.map((project, index) => (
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
                  }}
                >
                  <Star size={12} fill="#4f46e5" /> Featured
                </div>
              )}

              <div>
                <span
                  style={{
                    fontSize: '0.825rem',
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
                    marginBottom: '20px',
                  }}
                >
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        padding: '4px 10px',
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

                {/* Buttons & Interaction Toolbar */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '8px', flex: 1 }}>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                      style={{ padding: '8px 14px', fontSize: '0.85rem' }}
                    >
                      <Github size={15} /> Code
                    </a>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="btn btn-outline"
                      style={{ padding: '8px 14px', fontSize: '0.85rem' }}
                    >
                      <Eye size={15} /> Details
                    </button>
                  </div>

                  <button
                    onClick={() => handleLike(project.title)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 14px',
                      borderRadius: '9999px',
                      background: 'rgba(244, 63, 94, 0.08)',
                      border: '1px solid rgba(244, 63, 94, 0.25)',
                      color: '#e11d48',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <Heart size={15} fill="#e11d48" /> {likes[project.title] || 0}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onLike={handleLike}
          likesCount={likes[selectedProject.title]}
        />
      )}
    </section>
  );
};

export default Projects;
