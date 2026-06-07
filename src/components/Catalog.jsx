import React, { useRef, useEffect, useState } from 'react';

const CARDS = [
  {
    id: '01',
    name: 'MONOCHROME',
    desc: 'Чёрно-белая эстетика. Только графика и форма.\nПион, эвкалипт, анемона.',
    price: 'от 8 500 ₽',
    img: process.env.PUBLIC_URL + '/images/monochrome.jpg',
    color: '#1e2020',
  },
  {
    id: '02',
    name: 'WILD WOOD',
    desc: 'Лесная сказка с горькими нотами.\nПапоротник, гортензия, сухоцветы.',
    price: 'от 7 200 ₽',
    img: process.env.PUBLIC_URL + '/images/wildwood.jpg',
    color: '#1a2018',
  },
  {
    id: '03',
    name: 'AVANT-GARDE',
    desc: 'Архитектурный протест. Странные формы,\nнеожиданные текстуры.',
    price: 'от 12 000 ₽',
    img: process.env.PUBLIC_URL + '/images/avantgarde.jpg',
    color: '#201a20',
  },
];

export default function Catalog({ sectionRef, contactRef }) {
  const trackRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [sectionRef]);

  const onMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - trackRef.current.offsetLeft);
    setScrollLeft(trackRef.current.scrollLeft);
  };

  const onMouseLeave = () => setIsDragging(false);
  const onMouseUp = () => setIsDragging(false);

  const onMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX) * 1.8;
    trackRef.current.scrollLeft = scrollLeft - walk;
  };

  const scrollToContact = () => {
    contactRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="catalog"
      className="catalog-section"
      style={{ background: 'var(--bg-mid)' }}
    >
      <div className={`catalog-header fade-in${visible ? ' visible' : ''}`}>
        <div>
          <p className="section-label">Коллекции</p>
          <h2 className="catalog-title">Выберите своё<br /><em style={{ fontStyle: 'italic' }}>высказывание</em></h2>
        </div>
        <p className="catalog-hint">Листайте вправо</p>
      </div>

      <div
        className="catalog-track-wrap"
        ref={trackRef}
        onMouseDown={onMouseDown}
        onMouseLeave={onMouseLeave}
        onMouseUp={onMouseUp}
        onMouseMove={onMouseMove}
      >
        <div className="catalog-track">
          {CARDS.map((card, i) => (
            <div
              key={card.id}
              className={`catalog-card fade-in${visible ? ' visible' : ''}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {/* Image / placeholder */}
              <div
                className="catalog-card-bg"
                style={{
                  backgroundImage: `url('${card.img}')`,
                  backgroundColor: card.color,
                }}
              />
              <div className="catalog-card-overlay" />

              <div className="catalog-card-body">
                <p className="catalog-card-num">— {card.id}</p>
                <h3 className="catalog-card-name">{card.name}</h3>
                <p className="catalog-card-desc">
                  {card.desc.split('\n').map((line, j) => (
                    <span key={j}>{line}<br /></span>
                  ))}
                </p>
                <div className="catalog-card-footer">
                  <span className="catalog-card-price">{card.price}</span>
                  <button className="btn-card" onClick={scrollToContact}>
                    Заказать в&nbsp;1&nbsp;клик
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Teaser card */}
          <div className="catalog-card" style={{ background: 'transparent', border: '1px dashed rgba(201,168,76,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16, padding: 32, cursor: 'default' }}>
            <span style={{ fontSize: '2.5rem', color: 'var(--gold)', opacity: 0.4 }}>✦</span>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--text-faint)', textAlign: 'center', lineHeight: 2 }}>
              Более 30<br />коллекций<br />в каталоге
            </p>
            <button className="btn-gold" onClick={scrollToContact} style={{ fontSize: '0.6rem', padding: '12px 24px' }}>
              Все коллекции
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
