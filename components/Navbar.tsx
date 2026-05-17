'use client';

import React, { useState, useEffect } from 'react';

const COLORS = {
  primary: '#1C3E8A', // Bleu Gabotrack
  accent: '#F97316',  // Orange
  bgDark: '#12151A',  // Noir Anthracite sobre
};

const NAV_LINKS = [
  { label: 'Accueil', href: '#' },
  { label: 'Géolocalisation', href: '#geolocalisation' },
  { label: 'Vidéosurveillance', href: '#videosurveillance' },
  { label: 'Alarmes', href: '#alarmes' },
  { label: 'Contacts', href: '#contacts' },
];

const MenuIcon = () => (
  <svg width={24} height={24} fill="none" stroke="white" strokeWidth={2} viewBox="0 0 24 24">
    <path d="M3 12h18M3 6h18M3 18h18" />
  </svg>
);

const CloseIcon = () => (
  <svg width={24} height={24} fill="none" stroke="white" strokeWidth={2} viewBox="0 0 24 24">
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;900&family=Barlow:wght@400;600;700&display=swap');

        .navbar-root {
          font-family: 'Barlow', sans-serif;
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
        }

        /* ── Top bar : Très simple ── */
        .topbar {
          background: #0D0F13;
          padding: 8px 60px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        .topbar-info {
          display: flex;
          gap: 30px;
          font-size: 11px;
          color: #94A3B8;
          font-weight: 500;
        }

        /* ── Header : Couleur Sobre & Mate ── */
        .main-header {
          padding: 0 60px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 80px;
          background: ${COLORS.bgDark}; /* Couleur pleine, pas d'effet nuage */
          transition: all 0.3s ease;
        }

        /* Quand on scroll, on réduit juste un peu la hauteur */
        .main-header.solid {
          height: 65px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.4);
          border-bottom: 2px solid ${COLORS.accent};
        }

        /* ── Logo ── */
        .logo-text {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 24px;
          font-weight: 900;
          text-transform: uppercase;
          color: white;
          letter-spacing: 0.02em;
        }
        .logo-text span { color: ${COLORS.accent}; }

        /* ── Navigation ── */
        .desktop-nav {
          display: flex;
          gap: 30px;
        }
        .desktop-nav a {
          font-size: 13px;
          font-weight: 600;
          text-transform: uppercase;
          color: #CBD5E1;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .desktop-nav a:hover {
          color: ${COLORS.accent};
        }

        /* ── Bouton ── */
        .cta-btn {
          background: ${COLORS.accent};
          color: white;
          padding: 10px 20px;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 13px;
          font-weight: 700;
          text-transform: uppercase;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          transition: transform 0.2s ease, filter 0.2s ease;
        }
        .cta-btn:hover {
          filter: brightness(1.1);
          transform: translateY(-1px);
        }

        /* ── Mobile ── */
        @media (max-width: 1024px) {
          .topbar, .desktop-nav, .cta-btn { display: none; }
          .main-header { padding: 0 20px; height: 70px; }
          .mobile-toggle { display: block; background: none; border: none; cursor: pointer; }
        }

        .mobile-menu {
          position: absolute;
          top: 70px; left: 0; right: 0;
          background: #1A1E26;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 15px;
          opacity: 0;
          pointer-events: none;
          transform: translateY(-10px);
          transition: all 0.3s ease;
        }
        .mobile-menu.open {
          opacity: 1;
          pointer-events: auto;
          transform: translateY(0);
        }
        .mobile-menu a {
          color: white;
          text-decoration: none;
          font-weight: 600;
          font-size: 16px;
          padding: 10px 0;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }
      `}</style>

      <div className="navbar-root">
        {/* TOP BAR */}
        <div className="topbar">
          <div className="topbar-info">
            <span>✉ contact@gabotrack.ga</span>
            <span>✆ +241 74 33 04 22</span>
          </div>
          <div className="topbar-info" style={{ color: COLORS.accent }}>
            GABON
          </div>
        </div>

        {/* HEADER */}
        <header className={`main-header ${scrolled ? 'solid' : ''}`}>
          <a href="#" className="flex items-center gap-3 no-underline">
            <div className="w-9 h-9 bg-white flex items-center justify-center rounded">
               <img src="/gabotrack-logo.webp" alt="Logo" className="w-7 h-7 object-contain" />
            </div>
            <span className="logo-text">GABO<span>TRACK</span></span>
          </a>

          <nav className="desktop-nav">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href}>{link.label}</a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button className="cta-btn">Devis Gratuit</button>
            <button className="mobile-toggle hidden" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </header>

        {/* MOBILE MENU */}
        <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setMobileOpen(false)}>{link.label}</a>
          ))}
          <button className="cta-btn w-full">Devis Gratuit</button>
        </div>
      </div>
    </>
  );
}