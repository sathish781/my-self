import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Heart, X } from 'lucide-react';

const ProjectModal = ({ project, likes, onLike, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: 'rgba(0, 0, 0, 0.78)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel"
            style={{
              width: 'min(720px, 100%)',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: 'var(--bg-glass-strong)',
              border: '1px solid var(--border-accent)',
              padding: '26px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '14px', marginBottom: '18px' }}>
              <div>
                <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 700 }}>
                  {project.category}
                </span>
                <h3 className="font-display" style={{ fontSize: '1.6rem', fontWeight: 700, marginTop: '4px' }}>
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project modal"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  border: '1px solid var(--border-glass)',
                  background: 'var(--input-bg)',
                  color: 'var(--text-main)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid var(--border-glass)',
                marginBottom: '20px',
              }}
            >
              <img
                src={project.image}
                alt={`${project.title} preview`}
                style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', display: 'block' }}
              />
            </div>

            <p style={{ color: 'var(--text-muted)', marginBottom: '14px', lineHeight: 1.65 }}>
              <strong style={{ color: 'var(--text-main)' }}>Problem:</strong> {project.problem}
            </p>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px', lineHeight: 1.65 }}>
              <strong style={{ color: 'var(--text-main)' }}>Solution:</strong> {project.solution}
            </p>

            <div style={{ marginBottom: '20px' }}>
              <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 700, marginBottom: '10px' }}>
                KEY HIGHLIGHTS
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {project.highlights.map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '9px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    <CheckCircle2 size={16} color="var(--accent)" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                  style={{ padding: '10px 16px', fontSize: '0.86rem' }}
                >
                  <Github size={16} />
                  View Repository
                </a>
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-neon"
                    style={{ padding: '10px 16px', fontSize: '0.86rem' }}
                  >
                    <ExternalLink size={16} />
                    Open Live Demo
                  </a>
                ) : (
                  <span
                    className="font-mono"
                    style={{
                      padding: '10px 14px',
                      borderRadius: '12px',
                      fontSize: '0.8rem',
                      color: 'var(--text-muted)',
                      border: '1px dashed var(--border-accent)',
                      background: 'var(--accent-soft)',
                    }}
                  >
                    Live Demo URL: Editable Placeholder
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onLike}
                className="btn-glass"
                style={{ padding: '10px 14px', fontSize: '0.86rem' }}
              >
                <Heart size={15} color="var(--accent)" fill="var(--accent)" />
                {likes}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
