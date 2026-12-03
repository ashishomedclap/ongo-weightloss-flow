import React from 'react';
import { Lock } from 'lucide-react';

export default function RxSaludableFrame6Email({ email, onChangeEmail, onNext }) {
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  return (
    <div className="rxs-container">
      <h1 className="rxs-heading">Let&apos;s see if you qualify.</h1>
      <p className="rxs-sub">
        Create your account to start your medical questionnaire &mdash; about 3 minutes.
      </p>

      <div className="rxs-input-wrap" style={{ marginBottom: '20px' }}>
        <input
          type="email"
          className="rxs-input"
          placeholder="JOHNPOWELL@GMAIL.COM"
          value={email}
          onChange={(e) => onChangeEmail(e.target.value)}
        />
      </div>

      <button type="button" className="rxs-btn" disabled={!isValid} onClick={onNext}>
        Create account
      </button>

      <p style={{ textAlign: 'center', fontSize: '13.5px', color: '#374151', margin: '20px 0 0' }}>
        Don&apos;t have an account?{' '}
        <span
          onClick={onNext}
          style={{ textDecoration: 'underline', fontWeight: 600, cursor: 'pointer' }}
        >
          Create an account
        </span>
      </p>

      <div className="rxs-encrypt-box">
        <Lock size={15} color="#4b5563" />
        <span>RxSaludable takes your privacy seriously with industry leading encryption.</span>
      </div>
    </div>
  );
}
