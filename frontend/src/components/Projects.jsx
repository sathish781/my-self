import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye, FolderGit2, Github, Heart, Search, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [loadingLikes, setLoadingLikes] = useState(true);
  const [likes, setLikes] = useState({
    'Smart Traffic Finder': 19,
    'Buddy AI': 24,
    'InfraSight AI': 31,
    'Hostel Booking System': 15,
  });

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  const categories = ['All', 'AI & Geospatial', 'AI Platform', 'Full Stack'];

  useEffect(() => {
    let active = true;
    const fetchLikes = async () => {
      try {
        const res = await fetch(`${API_URL}/projects/likes`);
        const data = await res.json();
        if (active && res.ok && data.success && data.data) {
          setLikes((prev) => ({ ...prev, ...data.data }));
        }
      } catch {
        // Keep local defaults if backend is offline
      } finally {
        if (active) setLoadingLikes(false);
      }
    };

    fetchLikes();
    return () => {
      active = false;
    };
  }, [API_URL]);

  const handleLike = async (title) => {
    setLikes((prev) => ({ ...prev, [title]: (prev[title] || 0) + 1 }));
    try {
      await fetch(`${API_URL}/projects/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
    } catch {
      // Optimistic update remains
    }
  };

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const q = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !q ||
      project.title.toLowerCase().includes(q) ||
      project.problem.toLowerCase().includes(q) ||
      project.solution.toLowerCase().includes(q) ||
      project.stack.some((tech) => tech.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  return (
    <section id="projects" className="section-wrap">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          style={{ marginBottom: '34px' }}
        >
          <div className="section-kicker">
            <FolderGit2 size={14} />
            Featured Projects
          </div>
          <h2 className="section-title">
            Selected <span className="text-neon">Engineering Builds</span>
          </h2>
          <p className="section-desc">
            Real-world full-stack, geospatial, and AI systems engineered from problem discovery to deployment.
          </p>
        </motion.div>

        {/* Filter Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '28px',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} role="tablist" aria-label="Project categories">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  style={{
                    padding: '9px 16px',
                    borderRadius: '12px',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    border: active ? '1px solid var(--accent)' : '1px solid var(--border-glass)',
                    background: active ? 'var(--accent)' : 'var(--bg-glass)',
                    color: active ? '#ffffff' : 'var(--text-muted)',
                    boxShadow: active ? '0 6px 20px var(--accent-glow)' : 'none',
                    transition: 'all 0.22s ease',
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div style={{ position: 'relative', minWidth: 'min(280px, 100%)', flex: '0 1 300px' }}>
            <Search
              size={16}
              color="var(--text-dim)"
              style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter by tech or title..."
              aria-label="Filter projects by technology or title"
              className="glass-input"
              style={{ paddingLeft: '40px', paddingTop: '10px', paddingBottom: '10px' }}
            />
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-panel glass-panel-hover"
                style={{
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  {/* Thumbnail */}
                  <div
                    style={{
                      position: 'relative',
                      aspectRatio: '16 / 9',
                      overflow: 'hidden',
                      borderBottom: '1px solid var(--border-subtle)',
                      background: '#0a0a0c',
                    }}
                  >
                    <motion.img
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.4 }}
                      src={project.image}
                      alt={`${project.title} interactive interface preview`}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        top: '14px',
                        left: '14px',
                        display: 'flex',
                        gap: '8px',
                      }}
                    >
                      <span
                        className="font-mono"
                        style={{
                          padding: '5px 11px',
                          borderRadius: '999px',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          background: 'rgba(8, 8, 8, 0.82)',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid var(--border-accent)',
                          color: '#ffffff',
                        }}
                      >
                        {project.category}
                      </span>
                    </div>

                    {project.featured && (
                      <span
                        style={{
                          position: 'absolute',
                          top: '14px',
                          right: '14px',
                          padding: '5px 10px',
                          borderRadius: '999px',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          background: 'var(--accent)',
                          color: '#ffffff',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          boxShadow: '0 4px 14px var(--accent-glow)',
                        }}
                      >
                        <Sparkles size={12} />
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Body */}
                  <div style={{ padding: '24px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                        marginBottom: '14px',
                      }}
                    >
                      <h3 className="font-display" style={{ fontSize: '1.38rem', fontWeight: 700 }}>
                        {project.title}
                      </h3>

                      {loadingLikes ? (
                        <div className="skeleton-box" style={{ width: '58px', height: '30px' }} />
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleLike(project.title)}
                          aria-label={`Like ${project.title}`}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '6px 11px',
                            borderRadius: '999px',
                            border: '1px solid var(--border-glass)',
                            background: 'var(--input-bg)',
                            color: 'var(--text-main)',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                          }}
                        >
                          <Heart size={14} color="var(--accent)" fill="var(--accent)" />
                          {likes[project.title] ?? 0}
                        </button>
                      )}
                    </div>

                    {/* Problem & Solution */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
                      <div
                        style={{
                          padding: '11px 13px',
                          borderRadius: '12px',
                          background: 'var(--input-bg)',
                          borderLeft: '2px solid var(--accent)',
                        }}
                      >
                        <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent)', fontWeight: 700, marginBottom: '3px' }}>
                          PROBLEM
                        </div>
                        <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                          {project.problem}
                        </p>
                      </div>

                      <div
                        style={{
                          padding: '11px 13px',
                          borderRadius: '12px',
                          background: 'var(--input-bg)',
                          borderLeft: '2px solid var(--border-glass)',
                        }}
                      >
                        <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: 700, marginBottom: '3px' }}>
                          SOLUTION
                        </div>
                        <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    {/* Tech Stack */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono"
                          style={{
                            padding: '5px 10px',
                            borderRadius: '8px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            background: 'var(--accent-soft)',
                            border: '1px solid var(--border-accent)',
                            color: 'var(--text-main)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div
                  style={{
                    padding: '0 24px 22px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '10px',
                    alignItems: 'center',
                  }}
                >
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass"
                    style={{ padding: '10px 15px', fontSize: '0.84rem', borderRadius: '11px', flex: '1 1 auto' }}
                  >
                    <Github size={15} />
                    GitHub
                  </a>

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-neon"
                      style={{ padding: '10px 15px', fontSize: '0.84rem', borderRadius: '11px', flex: '1 1 auto' }}
                    >
                      <ExternalLink size={15} />
                      Live Demo
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="btn-neon"
                      style={{ padding: '10px 15px', fontSize: '0.84rem', borderRadius: '11px', flex: '1 1 auto' }}
                    >
                      <Eye size={15} />
                      Live Demo / Details
                    </button>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <div className="glass-panel" style={{ padding: '42px', textAlign: 'center', marginTop: '20px' }}>
            <p style={{ color: 'var(--text-muted)', fontWeight: 500 }}>
              No projects matched your filter. Try clearing the search or selecting "All".
            </p>
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        likes={selectedProject ? likes[selectedProject.title] ?? 0 : 0}
        onLike={() => selectedProject && handleLike(selectedProject.title)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
