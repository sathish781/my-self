import React from 'react';
import { X, ExternalLink, Github, CheckCircle, Star, Heart, Layers, Cpu, Server } from 'lucide-react';

const ProjectModal = ({ project, onClose, onLike, likesCount }) => {
  if (!project) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        background: 'rgba(15, 23, 42, 0.65)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        animation: 'fadeIn 0.25s ease',
      }}
      onClick={onClose}
    >
      <div
        className="glass-card"
        style={{
          width: '720px',
          maxWidth: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '36px',
          borderRadius: '28px',
          background: 'rgba(255, 255, 255, 0.95)',
          boxShadow: '0 25px 60px rgba(15, 23, 42, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.9)',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'rgba(241, 245, 249, 0.9)',
            border: '1px solid rgba(203, 213, 225, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#334155',
            transition: 'all 0.2s ease',
          }}
        >
          <X size={20} />
        </button>

        {/* Category Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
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
          {project.featured && (
            <span
              style={{
                background: 'rgba(79, 70, 229, 0.1)',
                color: '#4f46e5',
                fontSize: '0.75rem',
                fontWeight: 700,
                padding: '2px 10px',
                borderRadius: '9999px',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <Star size={12} fill="#4f46e5" /> Featured
            </span>
          )}
        </div>

        {/* Title */}
        <h2 style={{ fontSize: '2rem', color: '#0f172a', fontWeight: 900, marginBottom: '16px' }}>
          {project.title}
        </h2>

        {/* Overview Description */}
        <p style={{ color: '#334155', fontSize: '1.05rem', lineHeight: 1.7, fontWeight: 500, marginBottom: '28px' }}>
          {project.description}
        </p>

        {/* Key Features & Architecture Highlights */}
        <div style={{ marginBottom: '28px' }}>
          <h4 style={{ fontSize: '1.1rem', color: '#0f172a', fontWeight: 800, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Layers size={18} color="#4f46e5" /> Key Technical Highlights:
          </h4>
          <div style={{ display: 'grid', gap: '10px' }}>
            {project.highlights.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  background: 'rgba(248, 250, 252, 0.9)',
                  padding: '12px 16px',
                  borderRadius: '12px',
                  border: '1px solid rgba(226, 232, 240, 0.9)',
                }}
              >
                <CheckCircle size={18} color="#059669" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span style={{ fontSize: '0.925rem', color: '#1e293b', fontWeight: 600 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Pills */}
        <div style={{ marginBottom: '32px' }}>
          <h4 style={{ fontSize: '1.1rem', color: '#0f172a', fontWeight: 800, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Cpu size={18} color="#0891b2" /> Tech Stack Used:
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {project.tags.map((tag, tIdx) => (
              <span
                key={tIdx}
                style={{
                  padding: '6px 14px',
                  background: 'rgba(241, 245, 249, 0.9)',
                  border: '1px solid rgba(203, 213, 225, 0.9)',
                  borderRadius: '8px',
                  fontSize: '0.85rem',
                  color: '#0f172a',
                  fontWeight: 700,
                  fontFamily: 'var(--font-mono)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ padding: '12px 24px' }}
            >
              <Github size={18} /> View Repository
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ padding: '12px 24px' }}
            >
              <ExternalLink size={18} /> Live Preview
            </a>
          </div>

          <button
            onClick={() => onLike(project.title)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              borderRadius: '9999px',
              background: 'rgba(244, 63, 94, 0.1)',
              border: '1px solid rgba(244, 63, 94, 0.3)',
              color: '#e11d48',
              fontWeight: 800,
              fontSize: '0.9rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <Heart size={18} fill="#e11d48" /> {likesCount || 0} Likes
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
