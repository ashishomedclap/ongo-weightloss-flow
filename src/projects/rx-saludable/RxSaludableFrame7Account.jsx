import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Info } from 'lucide-react';

export default function RxSaludableFrame7Account({
  email,
  firstName,
  lastName,
  password,
  agreedTerms,
  onChangeField,
  onNext
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isValid =
    email.trim().length > 0 &&
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    password.length >= 8 &&
    agreedTerms;

  return (
    <div className="rxs-container">
      <h1 className="rxs-heading">Create an account</h1>
      <p className="rxs-sub">Enter your data and create a password to continue</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '16px' }}>
        <div className="rxs-input-wrap">
          <input
            type="email"
            className="rxs-input"
            placeholder="Email address"
            value={email}
            onChange={(e) => onChangeField('email', e.target.value)}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div className="rxs-input-wrap">
            <input
              type="text"
              className="rxs-input"
              placeholder="First name"
              value={firstName}
              onChange={(e) => onChangeField('firstName', e.target.value)}
            />
          </div>
          <div className="rxs-input-wrap">
            <input
              type="text"
              className="rxs-input"
              placeholder="Last name"
              value={lastName}
              onChange={(e) => onChangeField('lastName', e.target.value)}
            />
          </div>
        </div>

        <div className="rxs-input-wrap">
          <input
            type={showPassword ? 'text' : 'password'}
            className="rxs-input"
            placeholder="Password"
            value={password}
            onChange={(e) => onChangeField('password', e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            style={{ background: 'transparent', border: 0, cursor: 'pointer', color: '#6b7280' }}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      {/* Password rules */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', color: '#17974c', fontWeight: 500 }}>
          <Info size={15} fill="#17974c" color="#ffffff" />
          <span>Password must be at least 8 characters long</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', color: '#17974c', fontWeight: 500 }}>
          <Info size={15} fill="#17974c" color="#ffffff" />
          <span>Include at least one uppercase letter, one number, and one symbol</span>
        </div>
      </div>

      {/* Terms */}
      <label
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontSize: '13px',
          color: '#374151',
          marginBottom: '22px',
          cursor: 'pointer'
        }}
      >
        <input
          type="checkbox"
          checked={agreedTerms}
          onChange={(e) => onChangeField('agreedTerms', e.target.checked)}
          style={{ width: '18px', height: '18px', accentColor: '#3b8e6d', cursor: 'pointer' }}
        />
        <span>
          I agree to RxSaludable&apos;s <span style={{ textDecoration: 'underline' }}>terms</span> and{' '}
          <span style={{ textDecoration: 'underline' }}>privacy policy</span> and consent to{' '}
          <span style={{ textDecoration: 'underline' }}>telehealth</span>
        </span>
      </label>

      <button type="button" className="rxs-btn" disabled={!isValid} onClick={onNext}>
        Create account
      </button>

      <p style={{ textAlign: 'center', fontSize: '13.5px', color: '#374151', margin: '20px 0 0' }}>
        Already have an account? <span style={{ textDecoration: 'underline', fontWeight: 600 }}>Login</span>
      </p>

      <div className="rxs-encrypt-box">
        <Lock size={15} color="#4b5563" />
        <span>RxSaludable takes your privacy seriously with industry leading encryption.</span>
      </div>
    </div>
  );
}
