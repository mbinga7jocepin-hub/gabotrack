'use client';

import React, { useState } from 'react';

const COLORS = {
  primary: '#1C3E8A', // Bleu Gabotrack
  dark: '#0B1221',    // Fond sombre Premium
  accent: '#F97316',  // Orange Action
  lightBg: "#F8FAFC",
};

const services = [
  {
    id: '01',
    title: 'GÉOLOCALISATION & GESTION DE FLOTTE',
    description:
      'Prenez le contrôle total de vos actifs en temps réel. Optimisez vos itinéraires, réduisez la consommation de carburant et sécurisez vos véhicules au Gabon.',
    image: '/transport.jpg',
  },
  {
    id: '02',
    title: 'VIDÉOSURVEILLANCE HAUTE DÉFINITION',
    description:
      'Monitoring intelligent 24h/24. Nos systèmes IA détectent les intrusions et vous alertent instantanément sur votre smartphone, où que vous soyez.',
    image: '/cameras.jpg',
  },
  {
    id: '03',
    title: 'CONTRÔLE D\'ACCÈS & BIOMÉTRIE',
    description:
      'Sécurisez vos zones sensibles avec nos solutions de pointe : reconnaissance faciale, empreintes digitales et gestion centralisée des accès.',
    image: '/biometrie1.jpg',
  },
  {
    id: '04',
    title: 'DÉTECTION INCENDIE INTELLIGENTE',
    description:
      'Une protection proactive pour vos infrastructures. Systèmes de détection précoce et d\'extinction automatique certifiés aux normes internationales.',
    image: '/detecteur-incendie.jpg',
  },
];

const ArrowLeft = () => (
  <svg width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path d="M15 19l-7-7 7-7" />
  </svg>
);
const ArrowRight = () => (
  <svg width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path d="M9 5l7 7-7 7" />
  </svg>
);
const ArrowLink = () => (
  <svg width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

export default function ServicesSection() {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);

  const goTo = (idx: number) => {
    if (idx === current) return;
    setFading(true);
    setTimeout(() => {
      setCurrent(idx);
      setFading(false);
    }, 300);
  };

  const prev = () => goTo((current - 1 + services.length) % services.length);
  const next = () => goTo((current + 1) % services.length);

  const service = services[current];

  return (
    <>
      <style>{`
        .services-section {
          font-family: 'Barlow', sans-serif;
          width: 100%;
          min-height: 100vh;
          display: grid;
          grid-template-columns: 42% 58%;
          background: ${COLORS.dark};
        }

        /* ── Colonne gauche ── */
        .services-left {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 80px 60px;
          position: relative;
          z-index: 2;
          background: ${COLORS.dark};
        }

        .services-section-label {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 32px;
        }
        .services-section-label .num {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 14px;
          font-weight: 900;
          color: ${COLORS.accent};
          letter-spacing: 0.1em;
        }
        .services-section-label .line {
          width: 30px; height: 1px;
          background: rgba(255,255,255,0.15);
        }
        .services-section-label .tag {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
        }

        .services-heading {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(40px, 5vw, 65px);
          font-weight: 900;
          text-transform: uppercase;
          line-height: 0.92;
          color: white;
          letter-spacing: -0.01em;
          margin-bottom: 35px;
        }
        .services-heading .outline {
          -webkit-text-stroke: 1.5px rgba(255,255,255,0.8);
          color: transparent;
        }
        .services-heading .accent { color: ${COLORS.accent}; }

        .services-description {
          font-size: 16px;
          line-height: 1.8;
          color: #94A3B8;
          max-width: 420px;
          margin-bottom: 48px;
        }

        .services-cta {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: ${COLORS.primary};
          color: white;
          padding: 18px 36px;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          border: none;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          width: fit-content;
          border-radius: 4px;
        }
        .services-cta:hover { 
          background: ${COLORS.accent};
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.3);
        }

        /* ── Colonne droite ── */
        .services-right {
          position: relative;
          overflow: hidden;
        }

        .services-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          transition: opacity 0.5s ease, transform 8s ease;
          transform: scale(1.1);
        }
        .services-bg.visible { transform: scale(1); }
        .services-bg-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(11, 18, 33, 0.1) 0%,
            rgba(11, 18, 33, 0.7) 100%
          );
        }

        /* ── Carte info Gabotrack ── */
        .service-card {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: white;
          padding: 45px 55px;
          z-index: 10;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .service-card.fading {
          opacity: 0;
          transform: translateY(20px);
        }

        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .card-counter {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 24px;
          font-weight: 900;
          color: #E2E8F0;
          letter-spacing: 0.05em;
        }
        .card-counter span { color: ${COLORS.primary}; }

        .card-nav {
          display: flex;
          background: ${COLORS.lightBg};
          border: 1px solid #E2E8F0;
        }
        .card-nav button {
          width: 45px; height: 45px;
          display: flex; align-items: center; justify-content: center;
          background: transparent;
          border: none;
          color: ${COLORS.dark};
          cursor: pointer;
          transition: all 0.2s;
        }
        .card-nav button:first-child { border-right: 1px solid #E2E8F0; }
        .card-nav button:hover { background: ${COLORS.primary}; color: white; }

        .card-title {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(22px, 3vw, 32px);
          font-weight: 900;
          text-transform: uppercase;
          color: ${COLORS.dark};
          line-height: 1;
          margin-bottom: 18px;
          letter-spacing: 0.02em;
        }

        .card-divider {
          width: 60px;
          height: 4px;
          background: ${COLORS.accent};
          margin-bottom: 20px;
        }

        .card-desc {
          font-size: 15px;
          line-height: 1.8;
          color: #475569;
          font-weight: 400;
          max-width: 90%;
        }

        /* Dots */
        .services-dots {
          position: absolute;
          right: 30px;
          top: 50%;
          transform: translateY(-50%);
          z-index: 20;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .services-dot {
          width: 8px; height: 8px;
          border: 2px solid rgba(255,255,255,0.3);
          background: transparent;
          cursor: pointer;
          transition: all 0.3s;
        }
        .services-dot.active {
          background: ${COLORS.accent};
          border-color: ${COLORS.accent};
          height: 25px;
        }

        @media (max-width: 1100px) {
          .services-section { grid-template-columns: 1fr; }
          .services-left { padding: 80px 40px; }
          .services-right { min-height: 600px; }
          .service-card { padding: 40px 30px; }
        }
      `}</style>

      <section className="services-section">
        <div className="services-left">
          <div className="services-section-label">
            <span className="num">02</span>
            <div className="line" />
            <span className="tag">Expertise Gabotrack</span>
          </div>

          <h2 className="services-heading">
            SÉCURITÉ &<br />
            <span className="outline">TECHNOLOGIE</span><br />
            <span className="accent">SANS COMPROMIS.</span>
          </h2>

          <p className="services-description">
            Nous intégrons les meilleures solutions mondiales pour protéger vos actifs 
            stratégiques et fluidifier votre gestion opérationnelle au Gabon.
          </p>

          <button className="services-cta">
            Découvrir l'offre <ArrowLink />
          </button>
        </div>

        <div className="services-right">
          <div
            className={`services-bg ${!fading ? 'visible' : ''}`}
            style={{ backgroundImage: `url(${service.image})` }}
          />
          <div className="services-bg-overlay" />

          <div className="services-dots">
            {services.map((_, i) => (
              <div
                key={i}
                className={`services-dot${i === current ? ' active' : ''}`}
                onClick={() => goTo(i)}
                role="button"
              />
            ))}
          </div>

          <div className={`service-card${fading ? ' fading' : ''}`}>
            <div className="card-top">
              <div className="card-counter">
                <span>{service.id}</span> / 0{services.length}
              </div>
              <div className="card-nav">
                <button onClick={prev} aria-label="Précédent"><ArrowLeft /></button>
                <button onClick={next} aria-label="Suivant"><ArrowRight /></button>
              </div>
            </div>

            <div className="card-title">{service.title}</div>
            <div className="card-divider" />
            <div className="card-desc">{service.description}</div>
          </div>
        </div>
      </section>
    </>
  );
}