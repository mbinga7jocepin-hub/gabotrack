'use client';

import React, { useState } from 'react';

const COLORS = {
  primary: '#1C3E8A', // Bleu Gabotrack
  dark: '#0B1221',    // Fond sombre Premium
  accent: '#F97316',  // Orange Action
};

const testimonials = [
  {
    id: 1,
    quote:
      "Gabotrack possède un véritable savoir-faire en géolocalisation et sécurité électronique. Leur professionnalisme et leur engagement envers l'excellence sont remarquables au Gabon.",
    name: 'Jean-Pierre MBOUMBA',
    role: 'Directeur Logistique, TOTAL GABON',
    image: '/mboumba.jpg',
  },
  {
    id: 2,
    quote:
      "Grâce à leur système de vidéosurveillance intelligente, nous avons renforcé la sécurité de nos sites industriels. Une équipe réactive et des solutions sur mesure.",
    name: 'Sylvie NZAMBA',
    role: 'Responsable Sécurité, CIMAF GABON',
    image: '/nzamba.jpg',
  },
  {
    id: 3,
    quote:
      "La fiabilité de leur système de contrôle d'accès biométrique a transformé notre gestion quotidienne. C'est l'atout sécurité qui nous manquait.",
    name: 'Patrick OBAME',
    role: 'Chef De Site, SOCARCO',
    image: '/obame.jpg',
  },
];

const ChevronLeft = () => (
  <svg width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path d="M15 18l-6-6 6-6" />
  </svg>
);
const ChevronRight = () => (
  <svg width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path d="M9 6l6 6-6 6" />
  </svg>
);

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  const go = (idx: number, dir: 'left' | 'right') => {
    if (animating || idx === current) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setAnimating(false);
    }, 380);
  };

  const prev = () => go((current - 1 + testimonials.length) % testimonials.length, 'left');
  const next = () => go((current + 1) % testimonials.length, 'right');

  const t = testimonials[current];
  const prevT = testimonials[(current - 1 + testimonials.length) % testimonials.length];
  const nextT = testimonials[(current + 1) % testimonials.length];

  return (
    <>
      <style>{`
        .testi-section {
          font-family: 'Barlow', sans-serif;
          background: #F8FAFC;
          padding: 120px 0;
          overflow: hidden;
        }

        /* ── Header ── */
        .testi-header {
          padding: 0 80px;
          margin-bottom: 80px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .testi-label {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
        }
        .testi-label-line {
          width: 40px;
          height: 1px;
          background: ${COLORS.accent};
        }
        .testi-label-text {
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: ${COLORS.primary};
        }

        .testi-title {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(32px, 5vw, 56px);
          font-weight: 900;
          text-transform: uppercase;
          color: ${COLORS.dark};
          line-height: 1;
          letter-spacing: -0.02em;
          max-width: 900px;
        }

        /* ── Slider ── */
        .testi-slider {
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          min-height: 400px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .testi-side {
          flex-shrink: 0;
          width: 200px;
          height: 280px;
          position: relative;
          cursor: pointer;
          overflow: hidden;
          border-radius: 4px;
          transition: all 0.5s ease;
        }
        .testi-side img {
          width: 100%; height: 100%;
          object-fit: cover;
          filter: grayscale(100%) blur(4px);
          opacity: 0.3;
        }
        .testi-side-arrow {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 50px; height: 50px;
          border-radius: 50%;
          background: white;
          display: flex; align-items: center; justify-content: center;
          color: ${COLORS.dark};
          box-shadow: 0 10px 20px rgba(0,0,0,0.1);
          z-index: 5;
        }

        /* ── Card Centrale ── */
        .testi-center {
          display: flex;
          align-items: stretch;
          flex: 1;
          max-width: 850px;
          background: white;
          margin: 0 40px;
          box-shadow: 0 30px 60px -15px rgba(11, 18, 33, 0.08);
          border-radius: 8px;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .testi-center.exit-left { opacity: 0; transform: translateX(-30px) scale(0.98); }
        .testi-center.exit-right { opacity: 0; transform: translateX(30px) scale(0.98); }
        .testi-center.visible { opacity: 1; transform: translateX(0) scale(1); }

        .testi-main-photo {
          width: 280px;
          position: relative;
          background: ${COLORS.dark};
        }
        .testi-main-photo img {
          width: 100%; height: 100%;
          object-fit: cover;
          filter: grayscale(100%) contrast(1.1);
          opacity: 0.9;
        }

        .testi-content {
          flex: 1;
          padding: 50px 60px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
        }

        .testi-quote-icon {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 120px;
          color: ${COLORS.accent};
          position: absolute;
          top: -20px;
          left: 40px;
          opacity: 0.1;
          line-height: 1;
        }

        .testi-quote {
          font-size: 18px;
          line-height: 1.8;
          color: #334155;
          font-style: italic;
          margin-bottom: 30px;
          position: relative;
          z-index: 1;
        }

        .testi-footer {
          border-top: 1px solid #F1F5F9;
          padding-top: 25px;
        }
        .testi-name {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 18px;
          font-weight: 800;
          text-transform: uppercase;
          color: ${COLORS.primary};
          margin-bottom: 4px;
        }
        .testi-role {
          font-size: 13px;
          font-weight: 600;
          color: #64748B;
          letter-spacing: 0.02em;
        }

        /* ── Dots ── */
        .testi-nav-dots {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-top: 60px;
        }
        .testi-nav-dot {
          width: 10px; height: 10px;
          border-radius: 50%;
          background: #CBD5E1;
          cursor: pointer;
          transition: all 0.3s;
        }
        .testi-nav-dot.active {
          background: ${COLORS.accent};
          width: 30px;
          border-radius: 5px;
        }

        @media (max-width: 1024px) {
          .testi-side { display: none; }
          .testi-center { margin: 0 20px; }
          .testi-header { padding: 0 24px; }
        }
        @media (max-width: 640px) {
          .testi-center { flex-direction: column; }
          .testi-main-photo { width: 100%; height: 250px; }
          .testi-content { padding: 40px 30px; }
          .testi-quote { font-size: 16px; }
        }
      `}</style>

      <section className="testi-section">
        <div className="testi-header">
          <div className="testi-label">
            <div className="testi-label-line" />
            <span className="testi-label-text">Témoignages</span>
            <div className="testi-label-line" />
          </div>
          <h2 className="testi-title">
            ILS FONT CONFIANCE À L'EXPERTISE GABOTRACK.
          </h2>
        </div>

        <div className="testi-slider">
          {/* Previous side */}
          <div className="testi-side" onClick={prev}>
            <img src={prevT.image} alt={prevT.name} />
            <div className="testi-side-arrow"><ChevronLeft /></div>
          </div>

          {/* Center Card */}
          <div className={`testi-center ${animating ? (direction === 'right' ? 'exit-left' : 'exit-right') : 'visible'}`}>
            <div className="testi-main-photo">
              <img src={t.image} alt={t.name} />
            </div>

            <div className="testi-content">
              <span className="testi-quote-icon">“</span>
              <p className="testi-quote">{t.quote}</p>
              
              <div className="testi-footer">
                <div className="testi-name">{t.name}</div>
                <div className="testi-role">{t.role}</div>
              </div>
            </div>
          </div>

          {/* Next side */}
          <div className="testi-side" onClick={next}>
            <img src={nextT.image} alt={nextT.name} />
            <div className="testi-side-arrow"><ChevronRight /></div>
          </div>
        </div>

        <div className="testi-nav-dots">
          {testimonials.map((_, i) => (
            <div
              key={i}
              className={`testi-nav-dot ${i === current ? 'active' : ''}`}
              onClick={() => go(i, i > current ? 'right' : 'left')}
              role="button"
            />
          ))}
        </div>
      </section>
    </>
  );
}