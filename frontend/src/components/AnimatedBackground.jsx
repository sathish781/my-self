import React, { useEffect } from 'react';

const PARTICLES = [
  { left: '8%', top: '18%', size: 3, duration: '15s', delay: '0s' },
  { left: '19%', top: '72%', size: 2, duration: '19s', delay: '-4s' },
  { left: '28%', top: '34%', size: 3, duration: '17s', delay: '-8s' },
  { left: '41%', top: '82%', size: 2, duration: '21s', delay: '-2s' },
  { left: '54%', top: '22%', size: 3, duration: '16s', delay: '-6s' },
  { left: '66%', top: '64%', size: 2, duration: '20s', delay: '-10s' },
  { left: '76%', top: '28%', size: 3, duration: '18s', delay: '-3s' },
  { left: '85%', top: '76%', size: 2, duration: '22s', delay: '-9s' },
  { left: '92%', top: '42%', size: 3, duration: '16s', delay: '-5s' },
  { left: '14%', top: '48%', size: 2, duration: '23s', delay: '-12s' },
];

const AnimatedBackground = ({ theme }) => {
  const isDark = theme === 'dark';

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        document.documentElement.classList.add('animations-paused');
      } else {
        document.documentElement.classList.remove('animations-paused');
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      document.documentElement.classList.remove('animations-paused');
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="bg-system-root"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        background: isDark ? '#080808' : '#f6f6f8',
      }}
    >
      {/* Slowly Moving Radial Gradient Layer */}
      <div className="bg-radial-drift" />

      {/* Subtle Animated Grid */}
      <div className="bg-grid-layer" />

      {/* Subtle Noise Texture */}
      <div className="bg-noise-layer" />

      {/* GPU-Accelerated Ambient Light Orbs */}
      <div className="bg-orb bg-orb-primary" />
      <div className="bg-orb bg-orb-secondary" />

      {/* Lightweight CSS Floating Particles */}
      <div className="bg-particles-layer">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="bg-particle"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default AnimatedBackground;
