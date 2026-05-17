'use client';

import React from 'react';

const COLORS = {
  primary: '#1C3E8A', // Bleu Gabotrack
  accent: '#F97316',  // Orange Action
  text: '#4B5563',
  heading: '#0B1221',
  bg: '#F8FAFC'
};

export default function FooterGabotrack() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;900&family=Barlow:wght@400;500;600;700&display=swap');

        .gt-footer {
          font-family: 'Barlow', sans-serif;
          background: ${COLORS.bg};
          color: ${COLORS.text};
          border-top: 1px solid rgba(28, 62, 138, 0.1);
        }

        .gt-footer-top {
          display: grid;
          grid-template-columns: 1.4fr 1px 1fr 1fr 1fr;
          padding: 80px 72px 60px;
        }

        .gt-footer-sep {
          background: linear-gradient(to bottom, transparent, rgba(28, 62, 138, 0.1), transparent);
          margin: 0 48px;
        }

        .gt-footer-brand { padding-right: 40px; }

        .gt-footer-logo-text {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 24px;
          font-weight: 900;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: ${COLORS.heading};
          margin-bottom: 24px;
          display: block;
        }
        .gt-footer-logo-text span { color: ${COLORS.accent}; }

        .gt-footer-tagline {
          font-size: 14px;
          line-height: 1.8;
          color: #64748b;
          max-width: 300px;
        }

        .gt-footer-title {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 17px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: ${COLORS.heading};
          margin-bottom: 24px;
        }

        .gt-footer-list {
          list-style: none; padding: 0; margin: 0;
          display: flex; flex-direction: column; gap: 12px;
        }
        .gt-footer-list a {
          font-size: 14px;
          color: ${COLORS.text};
          text-decoration: none;
          transition: all 0.2s;
        }
        .gt-footer-list a:hover { color: ${COLORS.accent}; transform: translateX(5px); display: inline-block; }

        .gt-contact-item {
          display: flex; gap: 12px; margin-bottom: 16px; font-size: 14px;
        }
        .gt-contact-icon { color: ${COLORS.accent}; flex-shrink: 0; margin-top: 3px; }
        .gt-contact-item strong { color: ${COLORS.heading}; display: block; }

        .gt-footer-bottom {
          padding: 30px 72px;
          border-top: 1px solid rgba(28, 62, 138, 0.05);
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: white;
        }

        .gt-copy { font-size: 13px; color: #94a3b8; }
        .gt-copy a { color: ${COLORS.primary}; text-decoration: none; font-weight: 600; }

        .gt-socials { display: flex; gap: 10px; }
        .gt-social-btn {
          width: 36px; height: 36px;
          border-radius: 6px;
          background: ${COLORS.bg};
          display: flex; align-items: center; justify-content: center;
          color: ${COLORS.primary};
          transition: all 0.3s;
          text-decoration: none;
        }
        .gt-social-btn:hover {
          background: ${COLORS.accent};
          color: white;
          transform: translateY(-3px);
        }

        @media (max-width: 1024px) {
          .gt-footer-top { grid-template-columns: 1fr 1fr; gap: 40px; padding: 60px 40px; }
          .gt-footer-sep { display: none; }
          .gt-footer-brand { grid-column: 1 / -1; }
          .gt-footer-bottom { padding: 30px 40px; flex-direction: column; gap: 20px; text-align: center; }
        }
      `}</style>

      <footer className="gt-footer">
        <div className="gt-footer-top">
          {/* Marque */}
          <div className="gt-footer-brand">
            <span className="gt-footer-logo-text">
              GABO<span>TRACK</span>
            </span>
            <p className="gt-footer-tagline">
              Expert en solutions de sécurité électronique et géolocalisation au Gabon. 
              Protection et suivi en temps réel pour professionnels et particuliers.
            </p>
          </div>

          <div className="gt-footer-sep" />

          {/* Contact */}
          <div className="gt-col">
            <div className="gt-footer-title">Contact</div>
            <div className="gt-contact-item">
              <svg className="gt-contact-icon" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              <div>
                <strong>+241 62 77 97 55</strong>
                <span style={{ fontSize: '12px', opacity: 0.7 }}>Libreville, Gabon</span>
              </div>
            </div>
            <div className="gt-contact-item">
              <svg className="gt-contact-icon" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <div>
                <strong>contact@gabotrack.ga</strong>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="gt-col">
            <div className="gt-footer-title">Expertises</div>
            <ul className="gt-footer-list">
              <li><a href="#">Géolocalisation</a></li>
              <li><a href="#">Vidéosurveillance</a></li>
              <li><a href="#">Contrôle d'accès</a></li>
              <li><a href="#">Sécurité Incendie</a></li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="gt-col">
            <div className="gt-footer-title">Liens</div>
            <ul className="gt-footer-list">
              <li><a href="#">Réalisations</a></li>
              <li><a href="#">Demander un devis</a></li>
              <li><a href="#">Espace Client</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="gt-footer-bottom">
          <p className="gt-copy">
            &copy; 2026 <strong>Gabotrack</strong>. Développé par{' '}
            <a href="https://euclidian-tech.com" target="_blank">Euclidian-Tech</a>
          </p>

          <div className="gt-socials">
            {/* Facebook */}
            <a href="#" className="gt-social-btn">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="#" className="gt-social-btn">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            {/* X (Twitter) */}
            <a href="#" className="gt-social-btn">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            {/* Instagram */}
            <a href="#" className="gt-social-btn">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}