import React, { useState, useEffect } from 'react';

export default function Nav({ catalogRef, constructorRef, processRef, contactRef }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (ref) => {
    ref?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <a className="nav-logo" href="#top">
        Fleur <span>&amp;</span> Vanguard
      </a>

      <ul className="nav-links">
        <li><a href="#catalog" onClick={e => { e.preventDefault(); scrollTo(catalogRef); }}>Коллекции</a></li>
        <li><a href="#constructor" onClick={e => { e.preventDefault(); scrollTo(constructorRef); }}>Конструктор</a></li>
        <li><a href="#process" onClick={e => { e.preventDefault(); scrollTo(processRef); }}>Процесс</a></li>
        <li><a href="#contacts" onClick={e => { e.preventDefault(); scrollTo(contactRef); }}>Контакты</a></li>
      </ul>
    </nav>
  );
}
