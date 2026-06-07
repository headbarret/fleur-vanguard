import React, { useState, useEffect, useRef, useCallback } from 'react';

const SLIDES = [
  { src: process.env.PUBLIC_URL + '/images/hero-bg1.jpg', alt: 'Экзотический букет' },
  { src: process.env.PUBLIC_URL + '/images/hero-bg2.jpg', alt: 'Авторская флористика' },
  { src: process.env.PUBLIC_URL + '/images/hero-bg3.jpg', alt: 'Премиум цветы' },
];

const SLIDE_COLORS = ['#3a2d20', '#1e2a1e', '#2a1e2a'];

export default function Hero({ catalogRef }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [spotlight, setSpotlight] = useState({ x: -999, y: -999 });
  const heroRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrentSlide(s => (s + 1) % SLIDES.length);
    }, 4200);
    return () => clearInterval(timerRef.current);
  }, []);

  const handleMouseMove = useCallback((e) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setSpotlight({ x: -999, y: -999 });
  }, []);

  const scrollToCatalog = () => {
    catalogRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background slides */}
      <div className="hero-bg">
        {SLIDES.map((slide, i) => (
          <div
            key={i}
            className={`hero-slide${i === currentSlide ? ' active' : ''}`}
            style={{
              backgroundImage: `url('${slide.src}')`,
              backgroundColor: SLIDE_COLORS[i],
            }}
          />
        ))}
        <div className="hero-overlay" />

        {/* Spotlight effect */}
        <div
          className="hero-spotlight"
          style={{
            background: `radial-gradient(circle 220px at ${spotlight.x}px ${spotlight.y}px,
              rgba(255,255,255,0.07) 0%,
              rgba(255,255,255,0.02) 40%,
              transparent 70%)`,
          }}
        />
        {/* Sharpen mask — makes bg clear under cursor */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            pointerEvents: 'none',
            backdropFilter: 'blur(0px)',
            WebkitBackdropFilter: 'blur(0px)',
            maskImage: `radial-gradient(circle 160px at ${spotlight.x}px ${spotlight.y}px,
              transparent 0%,
              rgba(0,0,0,1) 70%)`,
            WebkitMaskImage: `radial-gradient(circle 160px at ${spotlight.x}px ${spotlight.y}px,
              transparent 0%,
              rgba(0,0,0,1) 70%)`,
          }}
        >
          <div style={{
            position: 'absolute', inset: 0,
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
          }} />
        </div>
      </div>

      {/* Content */}
      <div className="hero-content">
        <p className="hero-eyebrow">Fleur &amp; Vanguard · Москва</p>
        <h1 className="hero-title">
          Flowers are not<br />
          a <em>gift.</em><br />
          They are a statement.
        </h1>
        <p className="hero-sub">
          Премиум-флористика для тех, кто выбирает искусство
        </p>
        <div className="hero-btn-wrap">
          <button className="btn-gold" onClick={scrollToCatalog}>
            Выбрать букет
          </button>
        </div>
      </div>

      {/* Slide dots */}
      <div style={{
        position: 'absolute', bottom: 36, right: 48,
        display: 'flex', gap: 8, zIndex: 3,
      }}>
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            style={{
              width: i === currentSlide ? 28 : 8,
              height: 2,
              background: i === currentSlide ? 'var(--gold)' : 'rgba(201,168,76,0.3)',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              transition: 'all 0.4s ease',
            }}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <div className="hero-scroll-hint">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
