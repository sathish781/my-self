import React, { Suspense, lazy, useEffect, useState } from 'react';
import AnimatedBackground from './components/AnimatedBackground';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Education = lazy(() => import('./components/Education'));
const Certifications = lazy(() => import('./components/Certifications'));
const Achievements = lazy(() => import('./components/Achievements'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const AIChatWidget = lazy(() => import('./components/AIChatWidget'));

const SectionFallback = () => (
  <div className="section-wrap">
    <div className="container-xl">
      <div className="skeleton-box" style={{ height: '180px', width: '100%' }} />
    </div>
  </div>
);

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('sathish_portfolio_theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('sathish_portfolio_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="portfolio-shell">
      <CustomCursor />
      <ScrollProgress />
      <AnimatedBackground theme={theme} />
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
          <Skills />
          <Projects />
          <Education />
          <Certifications />
          <Achievements />
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
        <AIChatWidget />
      </Suspense>
    </div>
  );
}

export default App;
