import React from 'react';
import { ChevronLeft, HelpCircle, Languages } from 'lucide-react';
import logoSvg from '../../assets/rx-saludable/logo.svg';
import drOzitaAvatar from '../../assets/rx-saludable/dr-ozita-avatar.jpg';

export function RxSaludableLogo({ height = 28 }) {
  return (
    <img
      src={logoSvg}
      alt="RxSaludable"
      style={{ height: `${height}px`, width: 'auto', display: 'block', objectFit: 'contain' }}
    />
  );
}

export default function RxSaludableHeader({
  currentStepNumber = 1,
  totalSteps = 17,
  onBack,
  language = 'en',
  onToggleLanguage
}) {
  const pct = Math.min(100, Math.max(5, (currentStepNumber / totalSteps) * 100));

  return (
    <header style={{ width: '100%', padding: '14px 24px 8px', boxSizing: 'border-box' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          minHeight: '44px'
        }}
      >
        {/* Left: Back + Provider Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: 0 }}>
          <button
            type="button"
            onClick={onBack}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              background: 'transparent',
              border: 'none',
              color: '#374151',
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer',
              padding: '4px 6px'
            }}
          >
            <ChevronLeft size={16} />
            <span>Back</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img
              src={drOzitaAvatar}
              alt="Licensed healthcare provider"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '9999px',
                objectFit: 'cover',
                border: '2px solid #A7F3D0'
              }}
            />
            <div style={{ lineHeight: 1.2 }}>
              <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#111827' }}>
                Licensed healthcare providers
              </div>
              <div style={{ fontSize: '11.5px', color: '#6B7280' }}>
                Se habla espa&ntilde;ol
              </div>
            </div>
          </div>
        </div>

        {/* Center: Logo */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <RxSaludableLogo height={30} />
        </div>

        {/* Right: Language pill + Help */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button
            type="button"
            onClick={onToggleLanguage}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '9999px',
              border: '1.5px solid #17974c',
              background: '#ffffff',
              color: '#17974c',
              fontSize: '12.5px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            <Languages size={14} />
            <span>{language === 'en' ? 'Español' : 'English'}</span>
          </button>
          <HelpCircle size={18} color="#6B7280" />
        </div>
      </div>

      {/* Progress Bar */}
      <div
        style={{
          maxWidth: '280px',
          height: '6px',
          margin: '16px auto 0',
          borderRadius: '9999px',
          background: 'rgba(23, 151, 76, 0.28)',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            borderRadius: '9999px',
            background: '#17974c',
            transition: 'width 0.3s ease'
          }}
        />
      </div>
    </header>
  );
}

export function RxSaludableFooter() {
  return (
    <footer
      style={{
        marginTop: 'auto',
        padding: '24px 28px',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
        fontSize: '12px',
        color: '#374151'
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <span style={{ textDecoration: 'underline' }}>support@rxsaludable.com</span>
        <span style={{ textDecoration: 'underline' }}>https://rxsaludable.com/contact</span>
        <span>4707621986</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '9999px',
            border: '1px solid #9CA3AF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#111827',
            marginBottom: '4px'
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        </div>
        <span>Privacy</span>
        <span>Terms &amp; Conditions</span>
        <span>&copy;</span>
      </div>
    </footer>
  );
}
