import React from 'react';
import edenTileLogo from '../../assets/eden/eden-logo.png';

export default function EdenFrame19CreateAccount({ email, onChangeEmail, onNext }) {
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((email || '').trim());

  return (
    <div
      style={{
        maxWidth: '520px',
        width: '100%',
        margin: '0 auto',
        padding: '20px 20px 40px',
        display: 'flex',
        flexDirection: 'column',
        flex: 1
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '22px' }}>
        <div
          style={{
            width: '76px',
            height: '76px',
            borderRadius: '18px',
            overflow: 'hidden',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.08)',
            border: '2px solid #FFFFFF',
            backgroundColor: '#043927'
          }}
        >
          <img
            src={edenTileLogo}
            alt="Eden"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
      </div>

      <div style={{ marginBottom: '30px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h1
          style={{
            fontSize: '24px',
            fontWeight: 700,
            lineHeight: 1.4,
            letterSpacing: 0,
            color: '#1D1D1F',
            textAlign: 'center',
            margin: 0
          }}
        >
          You are almost there!
        </h1>
        <p
          style={{
            fontSize: '16px',
            fontWeight: 500,
            lineHeight: 1.2,
            letterSpacing: 0,
            color: '#1D1D1F',
            textAlign: 'center',
            margin: 0
          }}
        >
          Enter your email to get started
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            borderRadius: '16px',
            backgroundColor: '#FFFFFF',
            border: '1px solid #E0E0E0',
            padding: '14px 16px'
          }}
        >
          <input
            id="eden-signup-email"
            type="email"
            autoComplete="email"
            aria-label="Email address"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => onChangeEmail(e.target.value)}
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontSize: '16px',
              color: '#1D1D1F'
            }}
          />
        </div>

        <button
          type="button"
          disabled={!isValidEmail}
          onClick={onNext}
          style={{
            width: '100%',
            borderRadius: '9999px',
            border: 'none',
            padding: '15px',
            fontSize: '15px',
            fontWeight: 600,
            color: '#FFFFFF',
            backgroundColor: isValidEmail ? '#1D1D1F' : '#D1D1D1',
            cursor: isValidEmail ? 'pointer' : 'not-allowed',
            transition: 'background-color 150ms ease'
          }}
        >
          Continue
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '4px 0' }}>
          <div style={{ height: '1px', flex: 1, backgroundColor: '#000000' }} />
          <span style={{ fontSize: '13px', color: '#000000' }}>or</span>
          <div style={{ height: '1px', flex: 1, backgroundColor: '#000000' }} />
        </div>

        <button
          type="button"
          onClick={onNext}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            borderRadius: '9999px',
            border: '1px solid #000000',
            backgroundColor: '#FFFFFF',
            padding: '14px',
            fontSize: '15px',
            fontWeight: 600,
            color: '#1D1D1F',
            cursor: 'pointer'
          }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4" />
            <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853" />
            <path d="M3.964 10.707A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z" fill="#FBBC05" />
            <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.96L3.964 7.292C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335" />
          </svg>
          <span>Continue with Google</span>
        </button>
      </div>
    </div>
  );
}
