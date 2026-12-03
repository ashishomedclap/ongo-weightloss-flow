import React from 'react';

const US_STATES = [
  ['AL', 'Alabama'], ['AK', 'Alaska'], ['AZ', 'Arizona'], ['AR', 'Arkansas'],
  ['CA', 'California'], ['CO', 'Colorado'], ['CT', 'Connecticut'], ['DE', 'Delaware'],
  ['DC', 'District of Columbia'], ['FL', 'Florida'], ['GA', 'Georgia'], ['HI', 'Hawaii'],
  ['ID', 'Idaho'], ['IL', 'Illinois'], ['IN', 'Indiana'], ['IA', 'Iowa'],
  ['KS', 'Kansas'], ['KY', 'Kentucky'], ['LA', 'Louisiana'], ['ME', 'Maine'],
  ['MD', 'Maryland'], ['MA', 'Massachusetts'], ['MI', 'Michigan'], ['MN', 'Minnesota'],
  ['MS', 'Mississippi'], ['MO', 'Missouri'], ['MT', 'Montana'], ['NE', 'Nebraska'],
  ['NV', 'Nevada'], ['NH', 'New Hampshire'], ['NJ', 'New Jersey'], ['NM', 'New Mexico'],
  ['NY', 'New York'], ['NC', 'North Carolina'], ['ND', 'North Dakota'], ['OH', 'Ohio'],
  ['OK', 'Oklahoma'], ['OR', 'Oregon'], ['PA', 'Pennsylvania'], ['RI', 'Rhode Island'],
  ['SC', 'South Carolina'], ['SD', 'South Dakota'], ['TN', 'Tennessee'], ['TX', 'Texas'],
  ['UT', 'Utah'], ['VT', 'Vermont'], ['VA', 'Virginia'], ['WA', 'Washington'],
  ['WV', 'West Virginia'], ['WI', 'Wisconsin'], ['WY', 'Wyoming']
];

function formatUsPhone(raw) {
  const digits = raw.replace(/[^0-9]/g, '').slice(0, 10);
  if (digits.length === 0) return '';
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export default function ScienceFrame7Contact({
  firstName,
  lastName,
  email,
  phone,
  stateCode,
  consent,
  onChangeField,
  onNext
}) {
  const phoneDigits = phone.replace(/[^0-9]/g, '');
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isValid =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    emailValid &&
    phoneDigits.length === 10 &&
    stateCode.length > 0 &&
    consent;

  return (
    <div className="sco-step">
      <h1 className="sco-heading">
        Last step before we show you what you&apos;re approved for.
      </h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '16px',
          marginTop: '32px'
        }}
      >
        <label className="sco-field" htmlFor="sco-firstName">
          <span className="sco-field__label">First Name</span>
          <input
            id="sco-firstName"
            type="text"
            autoComplete="given-name"
            className="sco-field__input"
            placeholder="John"
            value={firstName}
            onChange={(e) => onChangeField('firstName', e.target.value)}
          />
        </label>

        <label className="sco-field" htmlFor="sco-lastName">
          <span className="sco-field__label">Last Name</span>
          <input
            id="sco-lastName"
            type="text"
            autoComplete="family-name"
            className="sco-field__input"
            placeholder="Doe"
            value={lastName}
            onChange={(e) => onChangeField('lastName', e.target.value)}
          />
        </label>
      </div>

      <div style={{ marginTop: '16px' }}>
        <label className="sco-field" htmlFor="sco-emailAddress">
          <span className="sco-field__label">Email</span>
          <input
            id="sco-emailAddress"
            type="email"
            autoComplete="email"
            className="sco-field__input"
            placeholder="johndoe@gmail.com"
            value={email}
            onChange={(e) => onChangeField('email', e.target.value)}
          />
        </label>
      </div>

      <div style={{ marginTop: '16px' }}>
        <label className="sco-field sco-field--phone" htmlFor="sco-phoneNumber">
          <span className="sco-field__label">Phone number</span>
          <span className="sco-field__prefix">&#127482;&#127480; +1</span>
          <input
            id="sco-phoneNumber"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            className="sco-field__input"
            placeholder="(123) 456-7890"
            value={phone}
            onChange={(e) => onChangeField('phone', formatUsPhone(e.target.value))}
          />
        </label>
      </div>

      <div style={{ marginTop: '16px' }}>
        <label className="sco-field sco-field--select" htmlFor="sco-state">
          <span className="sco-field__label">State</span>
          <select
            id="sco-state"
            className="sco-field__input"
            value={stateCode}
            onChange={(e) => onChangeField('stateCode', e.target.value)}
          >
            <option value="">Select your state</option>
            {US_STATES.map(([code, name]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <p className="sco-field__hint" style={{ marginTop: '8px' }}>
          We use this to match you with a clinician licensed in your state.
        </p>
      </div>

      <div style={{ marginTop: '24px' }}>
        <label
          htmlFor="sco-contactConsent"
          style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer' }}
        >
          <input
            id="sco-contactConsent"
            type="checkbox"
            checked={consent}
            onChange={(e) => onChangeField('contactConsent', e.target.checked)}
            style={{
              flex: '0 0 18px',
              width: '18px',
              height: '18px',
              marginTop: '2px',
              accentColor: '#0362fe',
              cursor: 'pointer'
            }}
          />
          <span className="sco-field__hint" style={{ margin: 0 }}>
            Yes, Science Co can email and text me about my treatment, order updates and offers. Message and data rates may apply. Reply STOP to opt out at any time.
          </span>
        </label>
      </div>

      <div style={{ marginTop: '24px' }}>
        <button
          type="button"
          className={`sco-btn${!isValid ? ' sco-btn--disabled' : ''}`}
          disabled={!isValid}
          onClick={onNext}
        >
          Get your plan <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </div>
  );
}
