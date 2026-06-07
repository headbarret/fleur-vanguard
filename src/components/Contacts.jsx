import React, { useState, useRef, useEffect } from 'react';

export default function Contacts({ sectionRef }) {
  const [phone, setPhone] = useState('');
  const [toast, setToast] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [sectionRef]);

  const handleSubmit = () => {
    if (!phone.trim()) return;
    setToast(true);
    setPhone('');
    setTimeout(() => setToast(false), 3200);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="contacts"
        className="contacts-section"
      >
        {/* Left */}
        <div className={`contacts-left fade-in${visible ? ' visible' : ''}`}>
          <p className="section-label">Контакты</p>
          <h2 className="contacts-tagline">
            Цветы увядают.<br />
            Впечатление —&nbsp;<em>никогда.</em>
          </h2>

          {/* Form */}
          <div className="contact-form">
            <input
              className="contact-input"
              type="tel"
              placeholder="+7 (___) ___-__-__"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button className="btn-gold" onClick={handleSubmit}>
              Заказать звонок
            </button>
          </div>

          {/* Social links */}
          <div className="contact-socials">
            <a
              href="https://wa.me/79001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              WhatsApp
            </a>
            <a
              href="https://t.me/fleurvanguard"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.96 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
              Telegram
            </a>
          </div>

          {/* Details */}
          <div className="contact-details">
            <div><strong>Адрес</strong><br />Москва, ул. Флористическая, 12</div>
            <div style={{ marginTop: 16 }}><strong>Телефон</strong><br />+7 (900) 123-45-67</div>
            <div style={{ marginTop: 16 }}><strong>Режим работы</strong><br />Ежедневно, 09:00 — 21:00</div>
          </div>
        </div>

        {/* Right */}
        <div
          className={`contacts-right fade-in${visible ? ' visible' : ''}`}
          style={{ transitionDelay: '0.2s' }}
        >
          {/* Map placeholder */}
          <div
            className="map-placeholder"
            onClick={() => window.open('https://maps.google.com', '_blank')}
            title="Открыть в Google Картах"
          >
            <span className="map-pin">◈</span>
            <span className="map-label">Открыть карту</span>
          </div>

          {/* Quote */}
          <p className="contact-quote">
            «Мы не продаём цветы. Мы создаём&nbsp;— <br />
            момент, который останется.»
          </p>

          {/* Decorative accent */}
          <div style={{
            marginTop: 48,
            paddingTop: 28,
            borderTop: '1px solid var(--glass-border)',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}>
            <div style={{ width: 40, height: 1, background: 'var(--gold)' }} />
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.58rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--text-faint)',
            }}>
              Fleur &amp; Vanguard · 2024
            </span>
          </div>
        </div>
      </section>

      {/* Toast notification */}
      <div className={`toast${toast ? ' show' : ''}`}>
        ✓ Заявка принята — перезвоним в течение 30 минут
      </div>
    </>
  );
}
