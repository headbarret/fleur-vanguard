import React, { useState, useRef, useEffect } from 'react';

const OCCASIONS = [
  {
    id: 'love',
    icon: '♡',
    label: 'СКАЗАТЬ\n«ЛЮБЛЮ»',
    concept: 'Красный не нужен. Форма и тишина скажут громче.',
    price: 'чек: от 7 500 ₽',
    img: process.env.PUBLIC_URL + '/images/love.jpg',
    color: '#2a1a1a',
  },
  {
    id: 'sorry',
    icon: '◌',
    label: 'ИЗВИНИТЬСЯ\nКРАСИВО',
    concept: 'Минимализм без пафоса. Мягкие тона, полевые травы.',
    price: 'чек: от 6 500 ₽',
    img: process.env.PUBLIC_URL + '/images/sorry.jpg',
    color: '#1a1e1a',
  },
  {
    id: 'status',
    icon: '✦',
    label: 'СТАТУСНЫЙ\nКОМПЛИМЕНТ',
    concept: 'Экзотика. Не кричит, но запоминается. Протэя, лотос.',
    price: 'чек: от 9 900 ₽',
    img: process.env.PUBLIC_URL + '/images/status.jpg',
    color: '#1a1a22',
  },
  {
    id: 'interior',
    icon: '⬡',
    label: 'ДЕКОР\nИНТЕРЬЕРА',
    concept: 'Сухоцветы и стабилизированный мох. На годы.',
    price: 'чек: от 5 500 ₽',
    img: process.env.PUBLIC_URL + '/images/interior.jpg',
    color: '#1e1e1a',
  },
];

export default function OccasionConstructor() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="constructor"
      className="occasion-section"
    >
      {/* Left — buttons */}
      <div className={`occasion-left fade-in${visible ? ' visible' : ''}`}>
        <p className="occasion-section-label">Конструктор</p>
        <h2 className="occasion-title">
          Повод&nbsp;&amp;<br />
          <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Эмоция</em>
        </h2>

        <div className="occasion-buttons">
          {OCCASIONS.map((occ, i) => (
            <button
              key={occ.id}
              className={`occasion-btn${active === i ? ' active' : ''}`}
              onClick={() => setActive(i)}
            >
              <span className="occasion-btn-icon">{occ.icon}</span>
              {occ.label.split('\n').map((line, j) => (
                <span key={j} style={{ display: 'block' }}>{line}</span>
              ))}
            </button>
          ))}
        </div>

        <div style={{ marginTop: 40, paddingTop: 28, borderTop: '1px solid var(--glass-border)' }}>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.62rem',
            letterSpacing: '0.12em',
            color: 'var(--text-faint)',
            lineHeight: 2,
          }}>
            Каждый букет — результат диалога.<br />
            Мы собираем под ваш запрос и повод.
          </p>
        </div>
      </div>

      {/* Right — display */}
      <div
        className={`occasion-right fade-in${visible ? ' visible' : ''}`}
        style={{ transitionDelay: '0.2s' }}
      >
        <div className="occasion-display">
          {OCCASIONS.map((occ, i) => (
            <div
              key={occ.id}
              className={`occasion-display-slide${active === i ? ' active' : ''}`}
            >
              <div
                className="occasion-display-bg"
                style={{
                  backgroundImage: `url('${occ.img}')`,
                  backgroundColor: occ.color,
                }}
              />
              <div className="occasion-display-overlay" />
              <div className="occasion-display-info">
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.55rem',
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                  marginBottom: 12,
                }}>
                  {occ.icon} {occ.label.replace('\n', ' ')}
                </div>
                <p className="occasion-display-concept">
                  &laquo;{occ.concept}&raquo;
                </p>
                <p className="occasion-display-price">{occ.price}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Indicator */}
        <div style={{
          display: 'flex',
          gap: 6,
          marginTop: 16,
          justifyContent: 'center',
        }}>
          {OCCASIONS.map((_, i) => (
            <div
              key={i}
              onClick={() => setActive(i)}
              style={{
                width: active === i ? 32 : 8,
                height: 2,
                background: active === i ? 'var(--gold)' : 'rgba(201,168,76,0.25)',
                cursor: 'pointer',
                transition: 'all 0.4s ease',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
