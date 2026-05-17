'use client';

import React, { useState } from 'react';

// ── Types & Data ──────────────────────────────────────────────────────────────
type Step = 'service' | 'details' | 'contact' | 'done';

const SERVICES = [
  {
    id: 'geoloc',
    icon: (
      <svg width={24} height={24} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path d="M12 21s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 7.2c0 7.3-8 11.8-8 11.8z" /><circle cx="12" cy="9" r="3" />
      </svg>
    ),
    label: 'Géolocalisation',
    desc: 'Tracking GPS & Flotte',
  },
  {
    id: 'video',
    icon: (
      <svg width={24} height={24} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.89L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
      </svg>
    ),
    label: 'Vidéosurveillance',
    desc: 'IA & Monitoring 24h/7',
  },
  {
    id: 'acces',
    icon: (
      <svg width={24} height={24} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
    label: 'Contrôle d\'accès',
    desc: 'Biométrie & Badges',
  },
  {
    id: 'alarme',
    icon: (
      <svg width={24} height={24} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    label: 'Systèmes Alarme',
    desc: 'Intrusion & Incendie',
  },
];

const COLORS = {
  primary: '#1C3E8A', // Bleu Gabotrack
  accent: '#F97316',  // Orange Action
  success: '#22C55E', // Vert Succès
  dark: '#0B1221',    // Fond Deep Blue
};

// ── Composant principal ───────────────────────────────────────────────────────
export default function CTADevisGabotrack() {
  const [step, setStep] = useState<Step>('service');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedSize, setSelectedSize] = useState('');
  const [urgency, setUrgency] = useState('');
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sending, setSending] = useState(false);

  const toggleService = (id: string) => {
    setSelectedServices(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    setSending(true);
    await new Promise(r => setTimeout(r, 2000));
    setSending(false);
    setStep('done');
  };

  const progress = step === 'service' ? 33 : step === 'details' ? 66 : 100;

  return (
    <>
      <style>{`
        .gt-cta {
          font-family: 'Barlow', sans-serif;
          background: ${COLORS.dark};
          min-height: 600px;
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          color: white;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 40px 100px -20px rgba(0,0,0,0.5);
          margin: 40px auto;
          max-width: 1200px;
        }

        /* ── Côté Gauche (Info) ── */
        .gt-info {
          background: linear-gradient(135deg, ${COLORS.primary} 0%, #071942 100%);
          padding: 60px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
        }

        .gt-info::after {
          content: 'GABOTRACK';
          position: absolute;
          bottom: -20px; left: -20px;
          font-size: 100px;
          font-weight: 900;
          opacity: 0.03;
          letter-spacing: -5px;
        }

        .gt-badge {
          background: rgba(249, 115, 22, 0.2);
          border: 1px solid ${COLORS.accent};
          color: ${COLORS.accent};
          padding: 6px 14px;
          border-radius: 100px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
          text-transform: uppercase;
          width: fit-content;
          margin-bottom: 30px;
        }

        .gt-title {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 48px;
          line-height: 1.1;
          font-weight: 900;
          text-transform: uppercase;
          margin-bottom: 20px;
        }

        .gt-perks {
          list-style: none; padding: 0; margin: 40px 0;
          display: flex; flex-direction: column; gap: 15px;
        }
        .gt-perk {
          display: flex; align-items: center; gap: 12px;
          font-size: 15px; opacity: 0.8;
        }
        .gt-perk svg { color: ${COLORS.accent}; }

        /* ── Côté Droit (Form) ── */
        .gt-form-side {
          padding: 60px;
          background: #ffffff05;
          backdrop-filter: blur(10px);
          display: flex;
          flex-direction: column;
        }

        .gt-progress {
          height: 3px; background: rgba(255,255,255,0.1);
          border-radius: 10px; margin-bottom: 40px;
          position: relative;
        }
        .gt-progress-fill {
          height: 100%; background: ${COLORS.accent};
          transition: width 0.4s ease;
        }

        .gt-step-title {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 24px; font-weight: 800;
          text-transform: uppercase; margin-bottom: 30px;
        }

        /* ── Grilles ── */
        .gt-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 12px; margin-bottom: 30px;
        }
        .gt-card {
          border: 1px solid rgba(255,255,255,0.1);
          padding: 20px; border-radius: 12px;
          cursor: pointer; transition: 0.2s;
          background: rgba(255,255,255,0.02);
        }
        .gt-card:hover { border-color: ${COLORS.accent}; background: rgba(249, 115, 22, 0.05); }
        .gt-card.active { border-color: ${COLORS.accent}; background: rgba(249, 115, 22, 0.1); }

        .gt-card-icon { margin-bottom: 12px; color: ${COLORS.accent}; opacity: 0.6; }
        .active .gt-card-icon { opacity: 1; }
        .gt-card-label { font-weight: 700; font-size: 14px; margin-bottom: 4px; }
        .gt-card-desc { font-size: 11px; opacity: 0.5; }

        /* ── Inputs ── */
        .gt-input-group { margin-bottom: 15px; }
        .gt-input {
          width: 100%; background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 14px; border-radius: 8px; color: white;
          font-family: inherit; outline: none;
        }
        .gt-input:focus { border-color: ${COLORS.primary}; }

        /* ── Boutons ── */
        .gt-btn-main {
          background: ${COLORS.accent};
          color: white; border: none;
          padding: 18px; border-radius: 8px;
          font-weight: 800; text-transform: uppercase;
          cursor: pointer; transition: 0.2s;
          letter-spacing: 1px; margin-top: 10px;
        }
        .gt-btn-main:hover { filter: brightness(1.2); transform: translateY(-2px); }
        .gt-btn-main:disabled { opacity: 0.3; cursor: not-allowed; }

        .gt-btn-back {
          background: none; border: none; color: rgba(255,255,255,0.4);
          margin-top: 15px; cursor: pointer; font-size: 12px;
        }

        @media (max-width: 900px) {
          .gt-cta { grid-template-columns: 1fr; margin: 20px; }
          .gt-info { padding: 40px; }
          .gt-form-side { padding: 40px; }
        }
      `}</style>

      <section className="gt-cta">
        {/* Colonne Info */}
        <div className="gt-info">
          <div className="gt-badge">Sécurité Electronique</div>
          <h2 className="gt-title">Prêt à sécuriser<br /><span style={{ color: COLORS.accent }}>votre activité ?</span></h2>
          <p style={{ opacity: 0.6, fontSize: '15px' }}>
            Obtenez une étude technique gratuite et un devis personnalisé sous 24h ouvrées.
          </p>
          <ul className="gt-perks">
            {['Analyse de site offerte', 'Matériel haute performance', 'Installation certifiée au Gabon'].map((text, i) => (
              <li key={i} className="gt-perk">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293l-4 4a1 1 0 01-1.414 0l-2-2a1 1 0 111.414-1.414L9 10.586l3.293-3.293a1 1 0 111.414 1.414z"/></svg>
                {text}
              </li>
            ))}
          </ul>
        </div>

        {/* Colonne Formulaire */}
        <div className="gt-form-side">
          {step !== 'done' && (
            <div className="gt-progress">
              <div className="gt-progress-fill" style={{ width: `${progress}%` }} />
            </div>
          )}

          {step === 'service' && (
            <>
              <h3 className="gt-step-title">1. Quel est votre besoin ?</h3>
              <div className="gt-grid">
                {SERVICES.map(s => (
                  <div 
                    key={s.id} 
                    className={`gt-card ${selectedServices.includes(s.id) ? 'active' : ''}`}
                    onClick={() => toggleService(s.id)}
                  >
                    <div className="gt-card-icon">{s.icon}</div>
                    <div className="gt-card-label">{s.label}</div>
                    <div className="gt-card-desc">{s.desc}</div>
                  </div>
                ))}
              </div>
              <button 
                className="gt-btn-main" 
                disabled={selectedServices.length === 0}
                onClick={() => setStep('details')}
              >
                Continuer
              </button>
            </>
          )}

          {step === 'details' && (
            <>
              <h3 className="gt-step-title">2. Votre projet</h3>
              <div className="gt-input-group">
                <label style={{ fontSize: 11, opacity: 0.5, marginBottom: 10, display: 'block' }}>TYPE DE STRUCTURE</label>
                <div className="gt-grid">
                  {['Particulier', 'PME / Bureau', 'Industrie / Logistique', 'Commerce'].map(size => (
                    <div 
                      key={size} 
                      className={`gt-card ${selectedSize === size ? 'active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                      style={{ padding: '12px' }}
                    >
                      <div className="gt-card-label" style={{ margin: 0 }}>{size}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="gt-input-group">
                <label style={{ fontSize: 11, opacity: 0.5, marginBottom: 10, display: 'block' }}>URGENCE</label>
                <div className="gt-grid" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                  {['Immédiat', '1 mois', 'Veille'].map(u => (
                    <div 
                      key={u} 
                      className={`gt-card ${urgency === u ? 'active' : ''}`}
                      onClick={() => setUrgency(u)}
                      style={{ padding: '10px', textAlign: 'center' }}
                    >
                      <div className="gt-card-label" style={{ fontSize: 12, margin: 0 }}>{u}</div>
                    </div>
                  ))}
                </div>
              </div>
              <button 
                className="gt-btn-main" 
                disabled={!selectedSize || !urgency}
                onClick={() => setStep('contact')}
              >
                Étape finale
              </button>
              <button className="gt-btn-back" onClick={() => setStep('service')}>← Retour</button>
            </>
          )}

          {step === 'contact' && (
            <>
              <h3 className="gt-step-title">3. Vos Coordonnées</h3>
              <div className="gt-input-group">
                <input 
                  className="gt-input" 
                  placeholder="Nom complet" 
                  onChange={e => setForm({...form, name: e.target.value})}
                />
              </div>
              <div className="gt-input-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <input 
                  className="gt-input" 
                  placeholder="Email" 
                  onChange={e => setForm({...form, email: e.target.value})}
                />
                <input 
                  className="gt-input" 
                  placeholder="Téléphone" 
                  onChange={e => setForm({...form, phone: e.target.value})}
                />
              </div>
              <div className="gt-input-group">
                <textarea 
                  className="gt-input" 
                  placeholder="Détails supplémentaires (optionnel)" 
                  rows={3} 
                  onChange={e => setForm({...form, message: e.target.value})}
                />
              </div>
              <button 
                className="gt-btn-main" 
                disabled={!form.name || !form.email || sending}
                onClick={handleSubmit}
              >
                {sending ? 'Traitement...' : 'Demander mon devis'}
              </button>
              <button className="gt-btn-back" onClick={() => setStep('details')}>← Retour</button>
            </>
          )}

          {step === 'done' && (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <div style={{ fontSize: 60, marginBottom: 20 }}>✅</div>
              <h3 className="gt-step-title">C'est envoyé !</h3>
              <p style={{ opacity: 0.6, lineHeight: 1.6 }}>
                Merci <strong>{form.name}</strong>. Nos experts analysent votre demande. 
                Vous recevrez une réponse par email ou téléphone sous 24h.
              </p>
              <button className="gt-btn-main" onClick={() => setStep('service')} style={{ width: 'auto', padding: '12px 30px' }}>Fermer</button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}