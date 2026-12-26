import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, Moon, Sun, Terminal, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Journey', href: '#journey', id: 'journey' },
  { label: 'Certifications', href: '#certifications', id: 'certifications' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

const Navbar = ({ theme, toggleTheme }) => {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: scrolled ? '12px' : '18px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(1220px, calc(100% - 28px))',
          zIndex: 100,
          transition: 'top 0.3s ease',
        }}
      >
        <nav
          aria-label="Primary Navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            padding: '10px 16px',
            borderRadius: '18px',
            background: 'var(--nav-bg)',
            backdropFilter: 'blur(20px) saturate(150%)',
            WebkitBackdropFilter: 'blur(20px) saturate(150%)',
            border: scrolled ? '1px solid var(--border-accent)' : '1px solid var(--border-glass)',
            boxShadow: scrolled ? 'var(--shadow-glass), 0 0 28px rgba(255, 38, 63, 0.12)' : 'var(--shadow-glass)',
          }}
        >
          {/* Brand */}
          <a
            href="#home"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontWeight: 700,
              fontSize: '1.05rem',
            }}
          >
            <span
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                background: 'var(--accent-soft)',
                border: '1px solid var(--border-accent)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent)',
              }}
            >
              <Terminal size={17} />
            </span>
            <span className="font-display">
              Sathish<span style={{ color: 'var(--accent)' }}>.dev</span>
            </span>
          </a>

          {/* Desktop Links */}
          <ul
            className="nav-desktop-links"
            style={{
              listStyle: 'none',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    style={{
                      position: 'relative',
                      padding: '8px 12px',
                      borderRadius: '10px',
                      fontSize: '0.86rem',
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? '#ffffff' : 'var(--text-muted)',
                      transition: 'color 0.2s ease',
                      display: 'inline-block',
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: '10px',
                          background: 'linear-gradient(135deg, var(--accent), #c8102a)',
                          boxShadow: '0 4px 16px var(--accent-glow)',
                          zIndex: -1,
                        }}
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                border: '1px solid var(--border-glass)',
                background: 'var(--bg-glass)',
                color: 'var(--text-main)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <a
              href={PROFILE.resumeUrl}
              download="Sathish_Kumar_S_Resume.pdf"
              className="btn-neon nav-desktop-links"
              style={{
                padding: '9px 14px',
                fontSize: '0.82rem',
                borderRadius: '11px',
                gap: '7px',
              }}
            >
              <Download size={15} />
              Resume
            </a>

            <button
              type="button"
              className="nav-mobile-toggle"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                border: '1px solid var(--border-glass)',
                background: 'var(--bg-glass)',
                color: 'var(--text-main)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Menu size={19} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDrawer}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(0, 0, 0, 0.65)',
                backdropFilter: 'blur(6px)',
                zIndex: 130,
              }}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              aria-label="Mobile Navigation Drawer"
              style={{
                position: 'fixed',
                top: 0,
                right: 0,
                bottom: 0,
                width: 'min(320px, 84vw)',
                background: 'var(--bg-glass-strong)',
                backdropFilter: 'blur(24px)',
                borderLeft: '1px solid var(--border-accent)',
                zIndex: 140,
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '28px',
                  }}
                >
                  <span className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                    Sathish<span style={{ color: 'var(--accent)' }}>.dev</span>
                  </span>
                  <button
                    type="button"
                    onClick={closeDrawer}
                    aria-label="Close navigation menu"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      border: '1px solid var(--border-glass)',
                      background: 'var(--bg-glass)',
                      color: 'var(--text-main)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <X size={18} />
                  </button>
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {NAV_LINKS.map((link) => {
                    const isActive = activeId === link.id;
                    return (
                      <li key={link.id}>
                        <a
                          href={link.href}
                          onClick={closeDrawer}
                          style={{
                            display: 'block',
                            padding: '12px 16px',
                            borderRadius: '12px',
                            fontWeight: isActive ? 700 : 500,
                            color: isActive ? '#ffffff' : 'var(--text-main)',
                            background: isActive ? 'var(--accent)' : 'transparent',
                            border: isActive ? '1px solid var(--accent)' : '1px solid transparent',
                          }}
                        >
                          {link.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <a
                href={PROFILE.resumeUrl}
                download="Sathish_Kumar_S_Resume.pdf"
                onClick={closeDrawer}
                className="btn-neon"
                style={{ width: '100%' }}
              >
                <Download size={16} />
                Download Resume
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
