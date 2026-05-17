'use client';

import React, { useEffect, useRef, useState } from 'react';

// ── Couleurs Gabotrack ───────────────────────────────────────────────────────
const COLORS = {
  primary: '#1C3E8A', // Bleu Gabotrack
  accent: '#F97316',  // Orange
  lightBg: '#F8FAFC',
};

const stats = [
  { value: 10,  suffix: '+', label: "ANNÉES D'EXPERTISE" },
  { value: 450, suffix: '+', label: 'VÉHICULES SOUS TRACKING' },
  { value: 120, suffix: '+', label: 'CLIENTS ACTIFS AU GABON' },
  { value: 98,  suffix: '%', label: 'DISPONIBILITÉ SERVEUR' },
];

function useInView(threshold = 0.3) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function AnimatedNumber({ value, duration = 2000, active }: { value: number; duration?: number; active: boolean }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, value, duration]);

  return <>{display}</>;
}

export default function AboutStats() {
  const { ref, inView } = useInView(0.25);

  return (
    <>
      <style>{`
        .about-section {
          font-family: 'Barlow', sans-serif;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 650px;
          position: relative;
          background: ${COLORS.lightBg};
        }

        .about-image-col {
          position: relative;
          overflow: hidden;
          min-height: 500px;
        }
        .about-image-bg {
          position: absolute;
          inset: 0;
          background-image: url('/installation_camera_surveillance.jpg');
          background-size: cover;
          background-position: center;
          transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .about-image-col:hover .about-image-bg {
          transform: scale(1.05);
        }
        .about-image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to right,
            rgba(28, 62, 138, 0.2) 0%,
            ${COLORS.lightBg} 100%
          );
        }

        .about-content-col {
          padding: 80px 60px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .about-badge {
          display: inline-block;
          background: rgba(28, 62, 138, 0.08);
          color: ${COLORS.primary};
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          padding: 8px 18px;
          border-radius: 4px;
          margin-bottom: 24px;
          width: fit-content;
        }

        .about-text-block {
          margin-bottom: 40px;
        }
        .about-text-block h2 {
          font-size: clamp(28px, 4vw, 38px);
          font-weight: 800;
          color: #0F172A;
          margin-bottom: 20px;
          line-height: 1.2;
        }
        .about-text-block p {
          font-size: 16px;
          line-height: 1.8;
          color: #475569;
          margin: 0 0 20px;
          max-width: 540px;
        }
        .about-text-bold { font-weight: 700; color: ${COLORS.primary}; }

        .about-divider {
          width: 50px;
          height: 4px;
          background: ${COLORS.accent};
          margin-bottom: 45px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }

        .stat-number {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(50px, 5vw, 72px);
          font-weight: 900;
          color: ${COLORS.primary};
          line-height: 1;
          display: flex;
          align-items: baseline;
          gap: 2px;
          margin-bottom: 10px;
        }
        .stat-suffix {
          font-size: 0.6em;
          color: ${COLORS.accent};
          font-weight: 900;
        }
        .stat-label {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #64748B;
          max-width: 180px;
          line-height: 1.4;
        }

        @media (max-width: 1024px) {
          .about-section { grid-template-columns: 1fr; }
          .about-image-col { min-height: 400px; }
          .about-image-overlay {
            background: linear-gradient(
              to bottom,
              transparent 0%,
              ${COLORS.lightBg} 100%
            );
          }
          .about-content-col { padding: 60px 30px; }
        }
      `}</style>

      <section className="about-section" ref={ref}>

        <div className="about-image-col">
          <div className="about-image-bg" />
          <div className="about-image-overlay" />
        </div>

        <div className="about-content-col">
          <span className="about-badge">Notre Expertise</span>

          <div className="about-text-block">
            <h2>Leader du Tracking et de la <span style={{color: COLORS.accent}}>Sécurité</span> au Gabon</h2>
            <p>
              <span className="about-text-bold">Gabotrack</span> redéfinit la surveillance d'actifs avec des technologies de pointe. Nous ne nous contentons pas de localiser ; nous fournissons des outils d'analyse pour optimiser vos opérations.
            </p>
            <p>
              De la <span className="about-text-bold">gestion de flotte</span> à la sécurisation de sites industriels, notre équipe intervient partout sur le territoire pour garantir la continuité de vos activités.
            </p>
          </div>

          <div className="about-divider" />

          <div className="stats-grid">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="stat-number">
                  <AnimatedNumber value={stat.value} duration={2200} active={inView} />
                  <span className="stat-suffix">{stat.suffix}</span>
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

      </section>
    </>
  );
}