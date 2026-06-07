import React, { useState, useRef, useEffect, useCallback } from 'react';

const STEPS = [
  {
    label: 'СРЕЗ НА ПЛАНТАЦИИ',
    heading: 'Утром, до жары',
    text: 'Только бутоны на пике зрелости. Срез производится в ранние часы, когда температура минимальна — это продлевает жизнь цветка на 30–40%. Никаких компромиссов на этапе выбора.',
  },
  {
    label: 'АВИА-ДОСТАВКА В ХОЛОДИЛЬНИК',
    heading: '2–4°C. Цветы спят',
    text: 'Рейс из Эквадора, Кении или Нидерландов — в зависимости от сорта. Специализированные контейнеры поддерживают точный климат. Свежесть остаётся.',
  },
  {
    label: 'СБОРКА ФЛОРИСТОМ',
    heading: 'Ручная работа без секатора',
    text: 'Каждый стебель — отдельное решение. Флорист не режет — он разламывает под углом, сохраняя капилляры. Форма букета — авторская, не шаблонная.',
  },
  {
    label: 'ДОСТАВКА В АКВАБОКСЕ',
    heading: 'Вода, фиксатор, курьер с обучением',
    text: 'Аквабокс поддерживает цветы в воде во время транспортировки. Курьер проходит инструктаж по обращению с живыми букетами. Доставка — как продолжение флористики.',
  },
];

export default function Timeline() {
  const [activeStep, setActiveStep] = useState(0);
  const [fillPercent, setFillPercent] = useState(0);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleScroll = useCallback(() => {
    if (!lineRef.current) return;
    const rect = lineRef.current.getBoundingClientRect();
    const windowH = window.innerHeight;
    const elementTop = rect.top;
    const elementHeight = rect.height;

    // How far we've scrolled into the element
    const scrolled = windowH - elementTop;
    const total = windowH + elementHeight;
    const raw = Math.min(Math.max(scrolled / total, 0), 1);
    const pct = raw * 100;
    setFillPercent(pct);

    // Auto-highlight step based on fill
    const stepIndex = Math.min(
      Math.floor(pct / 25),
      STEPS.length - 1
    );
    if (pct > 5) setActiveStep(stepIndex);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="timeline-section"
      style={{ background: 'var(--bg-asphalt)' }}
    >
      <div className={`timeline-header fade-in${visible ? ' visible' : ''}`}>
        <p className="section-label">Процесс</p>
        <h2 className="timeline-title">Свежесть<br />в деталях</h2>
      </div>

      <div className={`timeline-container fade-in${visible ? ' visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
        {/* Line column */}
        <div className="timeline-line-col" ref={lineRef}>
          <div className="timeline-line-track" />
          <div
            className="timeline-line-fill"
            style={{ height: `${fillPercent}%` }}
          />
        </div>

        {/* Steps */}
        <div className="timeline-items">
          {STEPS.map((step, i) => (
            <div
              key={i}
              className={`timeline-item${activeStep === i ? ' active' : ''}`}
            >
              <div
                className="timeline-dot-row"
                onClick={() => setActiveStep(i)}
              >
                <div className="timeline-dot" />
                <span className="timeline-dot-label">{step.label}</span>
              </div>

              <div className="timeline-item-content">
                <h4 className="timeline-item-heading">{step.heading}</h4>
                <p className="timeline-item-text">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
