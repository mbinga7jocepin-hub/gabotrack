'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

// Couleurs Gabotrack adaptées au style Premium
const COLORS = {
  primary: '#1C3E8A', // Bleu Gabotrack
  accent: '#F97316',  // Orange Signal
  dark: '#0A0F1A',    // Fond sombre
};

const slides = [
  {
    id: 1,
    counter: '01',
    bgClass: 'bg-slide-1',
    type: 'video' as const,
    src: '/download.mp4', 
    titleLine1: 'GÉOLOCALISATION',
    titleOutline: '& TRACKING',
    titleAccent: 'EN TEMPS RÉEL.',
    description:
      'Suivez vos véhicules et vos actifs partout au Gabon. Optimisez vos flottes et réduisez vos coûts opérationnels avec précision.',
    buttonText: 'DÉCOUVRIR LE TRACKING',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke={COLORS.accent} strokeWidth={2} width={24} height={24}>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    id: 2,
    counter: '02',
    bgClass: 'bg-slide-2',
    type: 'image' as const,
    src: '/biometrie.jpg',
    titleLine1: 'VIDÉOSURVEILLANCE',
    titleOutline: '& CONTRÔLE',
    titleAccent: 'INTELLIGENT.',
    description:
      "Gardez un œil sur vos locaux 24h/24. Solutions de caméras IP haute définition avec accès mobile sécurisé.",
    buttonText: 'NOS SYSTÈMES VIDÉO',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke={COLORS.accent} strokeWidth={2} width={24} height={24}>
        <path d="M23 7l-7 5 7 5V7z" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
  },
  {
    id: 3,
    counter: '03',
    bgClass: 'bg-slide-3',
    type: 'image' as const,
    src: '/alarme.jpg',
    titleLine1: 'SYSTÈMES D’ALARME',
    titleOutline: '& DÉTECTION',
    titleAccent: 'ANTI-INTRUSION.',
    description:
      "Sécurisez vos bâtiments contre toute intrusion au Gabon. Nos alarmes connectées vous alertent en temps réel sur smartphone.",
    buttonText: 'DEMANDER UN DEVIS',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke={COLORS.accent} strokeWidth={2} width={24} height={24}>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
];

const ArrowRight = () => (
  <svg width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);
const ChevronLeft = () => (
  <svg width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path d="M15 18l-6-6 6-6" />
  </svg>
);
const ChevronRight = () => (
  <svg width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path d="M9 18l6-6-6-6" />
  </svg>
);

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((idx: number) => {
    setVisible(false);
    setTimeout(() => {
      setCurrent(idx);
      setVisible(true);
    }, 320);
  }, []);

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo]);

  const resetAutoPlay = useCallback(() => {
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(next, 5500);
  }, [next]);

  useEffect(() => {
    resetAutoPlay();
    return () => { if (autoRef.current) clearInterval(autoRef.current); };
  }, [resetAutoPlay]);

  const slide = slides[current];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;700;900&family=Barlow:wght@400;500;600&display=swap');

        .hero-section {
          font-family: 'Barlow', sans-serif;
          position: relative;
          width: 100%;
          height: calc(100vh - 100px);
          min-height: 640px;
          overflow: hidden;
          background: ${COLORS.dark};
          margin-top: 100px;
        }

        .anim-enter { opacity: 1; transform: none; transition: opacity 0.55s ease, transform 0.55s ease; }
        .anim-exit { opacity: 0; transform: translateY(22px); }

        .text-outline { -webkit-text-stroke: 2px rgba(255,255,255,0.8); color: transparent; }

        .side-strip { clip-path: polygon(100% 0, 100% 100%, 0 100%, 38% 0); }

        .hero-dot {
          height: 8px; width: 8px;
          border: 1.5px solid rgba(255,255,255,0.4);
          background: transparent;
          cursor: pointer;
          transition: all 0.35s ease;
        }
        .hero-dot.active { background: ${COLORS.accent}; border-color: ${COLORS.accent}; width: 30px; }

        .hero-btn-primary {
          display: inline-flex; align-items: center; gap: 10px;
          background: ${COLORS.accent};
          color: white;
          padding: 18px 36px;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 13px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          border: none; cursor: pointer; transition: all 0.3s;
        }
        .hero-btn-primary:hover { filter: brightness(1.1); transform: translateY(-2px); box-shadow: 0 10px 20px rgba(249,115,22,0.3); }

        .hero-btn-secondary {
          display: inline-flex; align-items: center; gap: 10px;
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(10px);
          color: white;
          padding: 17px 36px;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 13px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          border: 1px solid rgba(255,255,255,0.2);
          cursor: pointer; transition: all 0.3s;
        }
        .hero-btn-secondary:hover { background: white; color: ${COLORS.primary}; }

        .arrow-btn {
          width: 50px; height: 50px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(10,15,26,0.5);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; color: white; transition: all 0.2s;
        }
        .arrow-btn:hover { border-color: ${COLORS.accent}; color: ${COLORS.accent}; }

        @keyframes progress-bar { from { width: 0%; } to { width: 100%; } }
      `}</style>

      <section className="hero-section">

        {/* Fonds & Vidéos */}
        {slides.map((s, i) => {
          const isActive = i === current;
          const overlayStyle: React.CSSProperties = {
            position: 'absolute', inset: 0,
            background: `linear-gradient(90deg, ${COLORS.dark} 0%, rgba(10,15,26,0.75) 45%, transparent 100%)`,
          };

          return (
            <div key={s.id} style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: isActive ? 1 : 0, transition: 'opacity 1s ease' }}>
              {s.type === 'video' ? (
                <video autoPlay loop muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
                  <source src={s.src} type="video/mp4" />
                </video>
              ) : (
                <div style={{ width: '100%', height: '100%', backgroundImage: `url(${s.src})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
              )}
              <div style={overlayStyle} />
            </div>
          );
        })}

        {/* Contenu Texte */}
        <div className="hero-content-pad" style={{ position: 'absolute', inset: 0, zIndex: 10, display: 'flex', alignItems: 'center', padding: '0 8%' }}>
          <div style={{ maxWidth: 750 }}>
            <div className={visible ? 'anim-enter' : 'anim-exit'} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 14, fontWeight: 900, color: COLORS.accent, letterSpacing: '0.2em' }}>
                {slide.counter} — GABOTRACK
              </span>
              <div style={{ width: 40, height: 1, background: COLORS.accent }} />
            </div>

            <h1 className={visible ? 'anim-enter' : 'anim-exit'} style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 'clamp(50px, 8vw, 100px)',
              fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.9, color: 'white', letterSpacing: '-0.02em', marginBottom: 24, transitionDelay: '0.1s'
            }}>
              {slide.titleLine1} <br />
              <span className="text-outline">{slide.titleOutline}</span> <br />
              <span style={{ color: COLORS.accent }}>{slide.titleAccent}</span>
            </h1>

            <p className={visible ? 'anim-enter' : 'anim-exit'} style={{ fontSize: 18, lineHeight: 1.6, color: 'rgba(255,255,255,0.7)', maxWidth: 550, marginBottom: 40, transitionDelay: '0.2s' }}>
              {slide.description}
            </p>

            <div className={`${visible ? 'anim-enter' : 'anim-exit'} flex gap-4 transition-delay-[0.3s]`}>
              <button className="hero-btn-primary">{slide.buttonText} <ArrowRight /></button>
              <button className="hero-btn-secondary">Nos Services</button>
            </div>
          </div>
        </div>

        {/* Bande Latérale Bleu Gabotrack */}
        <div className="side-strip-wrap" style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 100, zIndex: 20 }}>
          <div className="side-strip" style={{ position: 'absolute', inset: 0, background: COLORS.primary, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30 }}>
            <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontSize: 10, fontWeight: 700, letterSpacing: '0.4em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>
              SÉCURITÉ GABON
            </span>
            <div style={{ width: 55, height: 55, border: '1px solid rgba(255,255,255,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.05)' }}>
               <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{slide.icon}</div>
            </div>
          </div>
        </div>

        {/* Navigation Flèches */}
        <div style={{ position: 'absolute', bottom: 40, left: '8%', zIndex: 20, display: 'flex', gap: 15 }}>
          <button className="arrow-btn" onClick={() => { prev(); resetAutoPlay(); }} aria-label="Précédent"><ChevronLeft /></button>
          <button className="arrow-btn" onClick={() => { next(); resetAutoPlay(); }} aria-label="Suivant"><ChevronRight /></button>
        </div>

        {/* Barre de progression Orange */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 100, height: 4, background: 'rgba(255,255,255,0.1)', zIndex: 20 }}>
          <div key={current} style={{ height: '100%', background: COLORS.accent, animation: 'progress-bar 5.5s linear forwards' }} />
        </div>

      </section>
    </>
  );
}