import React, { useRef, useEffect, useState, useCallback } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import OccasionConstructor from './components/OccasionConstructor';
import Timeline from './components/Timeline';
import Contacts from './components/Contacts';

function App() {
  const catalogRef = useRef(null);
  const constructorRef = useRef(null);
  const processRef = useRef(null);
  const contactRef = useRef(null);

  // Custom cursor
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorLarge, setCursorLarge] = useState(false);

  const handleMouseMove = useCallback((e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Cursor enlarge on interactive elements
    const onEnter = () => setCursorLarge(true);
    const onLeave = () => setCursorLarge(false);

    const interactives = document.querySelectorAll('button, a, [data-cursor]');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      interactives.forEach(el => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, [handleMouseMove]);

  return (
    <div id="top">
      {/* Custom cursor */}
      <div
        className={`custom-cursor${cursorLarge ? ' cursor-large' : ''}`}
        style={{
          left: cursorPos.x,
          top: cursorPos.y,
        }}
      />

      <Nav
        catalogRef={catalogRef}
        constructorRef={constructorRef}
        processRef={processRef}
        contactRef={contactRef}
      />

      <Hero catalogRef={catalogRef} />

      {/* Divider */}
      <div style={{
        height: 1,
        background: 'linear-gradient(to right, transparent, var(--gold-dim), transparent)',
      }} />

      <Catalog sectionRef={catalogRef} contactRef={contactRef} />

      <div style={{
        height: 1,
        background: 'linear-gradient(to right, transparent, var(--gold-dim), transparent)',
      }} />

      <div ref={constructorRef}>
        <OccasionConstructor />
      </div>

      <div style={{
        height: 1,
        background: 'linear-gradient(to right, transparent, var(--gold-dim), transparent)',
      }} />

      <Timeline />

      <Contacts sectionRef={contactRef} />

      {/* Footer */}
      <footer className="footer">
        <span className="nav-logo" style={{ fontSize: '0.95rem' }}>
          Fleur <span style={{ color: 'var(--gold)' }}>&amp;</span> Vanguard
        </span>
        <span className="footer-copy">
          © 2024 · Москва · Премиум флористика
        </span>
        <span className="footer-copy" style={{ opacity: 0.5 }}>
          Flowers are a statement
        </span>
      </footer>
    </div>
  );
}

export default App;
