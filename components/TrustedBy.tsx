'use client';

import React, { useState } from 'react';

const COLORS = {
  primary: '#1C3E8A', // Bleu Gabotrack
  accent: '#F97316',  // Orange
};

const partners = [
  { name: 'GATES FOUNDATION', src: '/logos/logo1.jpg' },
  { name: 'MERCK',            src: '/logos/logo2.jpg' },
  { name: 'UNICEF',           src: '/logos/logo3.jpg' },
  { name: 'WHO',              src: '/logos/logo4.jpg' },
  { name: 'WORLD BANK',       src: '/logos/logo5.jpg' },
  { name: 'GAVI',             src: '/logos/logo6.jpg' },
];

function PartnerLogo({ name, src }: { name: string; src: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 64px',
        flexShrink: 0,
        filter: 'grayscale(100%)',
        opacity: 0.4,
        transition: 'all 0.4s ease',
        cursor: 'pointer',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.filter = 'grayscale(0%)';
        (e.currentTarget as HTMLDivElement).style.opacity = '1';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.filter = 'grayscale(100%)';
        (e.currentTarget as HTMLDivElement).style.opacity = '0.4';
      }}
    >
      {failed ? (
        <span style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: 13,
          fontWeight: 900,
          letterSpacing: '0.18em',
          color: COLORS.primary,
          whiteSpace: 'nowrap',
          textTransform: 'uppercase',
        }}>
          {name}
        </span>
      ) : (
        <img
          src={src}
          alt={name}
          onError={() => setFailed(true)}
          style={{
            height: '80px',
            width: 'auto',
            maxWidth: '220px',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      )}
    </div>
  );
}

export default function TrustedBy() {
  const repeated = [...partners, ...partners, ...partners];

  return (
    <>
      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .trusted-track {
          display: flex;
          align-items: center;
          width: max-content;
          animation: marquee 35s linear infinite;
          padding: 20px 0;
        }
        .trusted-viewport:hover .trusted-track {
          animation-play-state: paused;
        }
      `}</style>

      <section style={{ background: '#ffffff', padding: '80px 0', borderTop: '1px solid #f0f0f0' }}>

        {/* Titre adapté Gabotrack */}
        <div style={{ textAlign: 'center', marginBottom: 48, padding: '0 24px' }}>
          <span style={{
            display: 'inline-block',
            background: 'rgba(28, 62, 138, 0.1)',
            color: COLORS.primary,
            fontSize: 10,
            fontWeight: 900,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            padding: '6px 16px',
            borderRadius: 4,
            marginBottom: 16,
          }}>
            Partenaires
          </span>
          <h2 style={{
            fontFamily: "'Barlow', sans-serif",
            fontSize: 'clamp(26px, 4vw, 36px)',
            fontWeight: 700,
            color: '#0F172A',
            letterSpacing: '-0.02em',
            margin: 0,
          }}>
            Ils nous font <span style={{ color: COLORS.accent }}>confiance</span>
          </h2>
          <div style={{ width: 48, height: 4, background: COLORS.accent, borderRadius: 99, margin: '20px auto 0' }} />
        </div>

        {/* Marquee */}
        <div className="trusted-viewport" style={{ position: 'relative', overflow: 'hidden', display: 'flex' }}>

          {/* Fondu gauche */}
          <div style={{
            pointerEvents: 'none', position: 'absolute',
            top: 0, bottom: 0, left: 0,
            width: 120,
            background: 'linear-gradient(to right, white, transparent)',
            zIndex: 10,
          }} />

          {/* Fondu droite */}
          <div style={{
            pointerEvents: 'none', position: 'absolute',
            top: 0, bottom: 0, right: 0,
            width: 120,
            background: 'linear-gradient(to left, white, transparent)',
            zIndex: 10,
          }} />

          <div className="trusted-track">
            {repeated.map((partner, index) => (
              <PartnerLogo key={index} name={partner.name} src={partner.src} />
            ))}
          </div>

        </div>
      </section>
    </>
  );
}