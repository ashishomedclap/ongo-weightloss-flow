import React from 'react';
import { Check, CreditCard, FileText, HeartHandshake } from 'lucide-react';
import heroMedsImg from '../../assets/good-rx/hero-medications.webp';
import eligibilityImg from '../../assets/good-rx/eligibility-success.webp';

export function GoodRxIntroStep({ onNext, onGoToLogin }) {
  return (
    <div style={{ textAlign: 'center', paddingTop: 12 }}>
      <h1 className="grx-h1 center">
        1 in 8 Americans use GLP-1s to lose weight
      </h1>
      <p className="grx-subtitle center" style={{ maxWidth: 360, margin: '0 auto 20px' }}>
        We’ll help you get started with proven medications and online care.
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', margin: '0 auto 24px' }}>
        <img
          src={heroMedsImg}
          alt="FDA-approved GLP-1 medications"
          style={{ width: 250, height: 250, objectFit: 'contain' }}
        />
      </div>

      <button type="button" className="grx-btn-primary" onClick={onNext}>
        See if you’re eligible
      </button>

      <p style={{ fontSize: 15, marginTop: 20, marginBottom: 14 }}>
        Already have an account?{' '}
        <button
          type="button"
          onClick={onGoToLogin}
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            font: 'inherit',
            fontWeight: 600,
            color: '#12110f',
            cursor: 'pointer',
          }}
        >
          Log in
        </button>
      </p>

      <p className="grx-legal-links" style={{ marginBottom: 14 }}>
        By continuing, you agree to the{' '}
        <a href="#terms" onClick={(e) => e.preventDefault()}>GoodRx Terms of Use</a>,{' '}
        <a href="#care-terms" onClick={(e) => e.preventDefault()}>GoodRx Care Direct Terms and Conditions</a>, and{' '}
        <a href="#privacy" onClick={(e) => e.preventDefault()}>Privacy Policy</a>.
        <br />
        Source: <a href="#rand" onClick={(e) => e.preventDefault()}>RAND study (2025)</a>
      </p>

      <p style={{ fontSize: 12, color: '#4b4943' }}>
        Telehealth is not appropriate for emergency situations.
      </p>
    </div>
  );
}

export function GoodRxBmiStep({ formData, updateField, onNext, onGoToLogin }) {
  const feet = Number(formData.heightFeet) || 0;
  const inches = Number(formData.heightInches) || 0;
  const weight = Number(formData.weightLbs) || 0;
  const totalInches = feet * 12 + inches;
  const bmi = totalInches > 0 && weight > 0 ? ((weight / (totalInches * totalInches)) * 703).toFixed(1) : null;

  return (
    <div style={{ paddingTop: 12 }}>
      <h1 className="grx-h2" style={{ marginBottom: 22 }}>
        What’s your current height and weight?
      </h1>

      <div className="grx-field-grid-2">
        <div className="grx-field">
          <label className="grx-field-label" htmlFor="grx-feet">Height (feet)</label>
          <input
            id="grx-feet"
            className="grx-field-input"
            type="number"
            min="3"
            max="8"
            value={formData.heightFeet}
            onChange={(e) => updateField('heightFeet', e.target.value)}
          />
        </div>
        <div className="grx-field">
          <label className="grx-field-label" htmlFor="grx-inches">Height (inches)</label>
          <input
            id="grx-inches"
            className="grx-field-input"
            type="number"
            min="0"
            max="11"
            value={formData.heightInches}
            onChange={(e) => updateField('heightInches', e.target.value)}
          />
        </div>
      </div>

      <div className="grx-field">
        <label className="grx-field-label" htmlFor="grx-weight">Weight (pounds)</label>
        <input
          id="grx-weight"
          className="grx-field-input"
          type="number"
          min="60"
          max="800"
          value={formData.weightLbs}
          onChange={(e) => updateField('weightLbs', e.target.value)}
        />
      </div>

      {bmi && (
        <div style={{ fontSize: 13, color: '#5c5a53', marginBottom: 16 }}>
          Calculated BMI: <strong style={{ color: '#12110f' }}>{bmi}</strong>
        </div>
      )}

      <p style={{ textAlign: 'center', fontSize: 14, margin: '18px 0' }}>
        Already have an account?{' '}
        <button
          type="button"
          className="grx-link"
          style={{ background: 'none', border: 'none', padding: 0, font: 'inherit' }}
          onClick={onGoToLogin}
        >
          Log in
        </button>
      </p>

      <button
        type="button"
        className="grx-btn-primary"
        disabled={!totalInches || !weight}
        onClick={onNext}
      >
        Continue
      </button>
    </div>
  );
}

export function GoodRxEligibilityStep({ onNext }) {
  return (
    <div style={{ paddingTop: 12 }}>
      <h1 className="grx-h1">Good news!</h1>
      <p className="grx-subtitle" style={{ fontSize: 16, color: '#12110f', marginBottom: 24 }}>
        Based on this info, <strong>you may be eligible</strong> for GLP-1 treatment. Let’s find the best option for your goals.
      </p>

      <button type="button" className="grx-btn-primary" onClick={onNext}>
        Continue
      </button>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 28 }}>
        <img
          src={eligibilityImg}
          alt="Patient smiling"
          style={{ width: '100%', maxWidth: 380, height: 'auto', display: 'block' }}
        />
      </div>
    </div>
  );
}

export function GoodRxLoginStep({ formData, updateField, onNext }) {
  return (
    <div style={{ paddingTop: 20 }}>
      <h1 className="grx-h2" style={{ fontSize: 28, marginBottom: 8 }}>
        Find the right treatment for you
      </h1>
      <p className="grx-subtitle" style={{ marginBottom: 20 }}>
        Enter your email to see options tailored to your goals and health history.
      </p>

      <div className="grx-field" style={{ marginBottom: 16 }}>
        <label className="grx-field-label" htmlFor="grx-email">Email</label>
        <input
          id="grx-email"
          className="grx-field-input"
          type="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={(e) => updateField('email', e.target.value)}
        />
      </div>

      <button type="button" className="grx-btn-primary" onClick={onNext}>
        Continue
      </button>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          margin: '20px 0',
          color: '#5c5a53',
          fontSize: 12,
          fontWeight: 600,
        }}
      >
        <span style={{ flex: 1, height: 1, background: '#d4d1c8' }} />
        <span>OR</span>
        <span style={{ flex: 1, height: 1, background: '#d4d1c8' }} />
      </div>

      <button type="button" className="grx-btn-outline" onClick={onNext}>
        <span style={{ fontWeight: 800, color: '#4285F4', fontSize: 17 }}>G</span>
        Continue with Google
      </button>
    </div>
  );
}

export function GoodRxProfileNameStep({ formData, updateField, onNext }) {
  return (
    <div style={{ paddingTop: 20 }}>
      <h1 className="grx-h2" style={{ fontSize: 28, marginBottom: 8 }}>
        Complete profile
      </h1>
      <p className="grx-subtitle" style={{ color: '#12110f', marginBottom: 22 }}>
        Make sure this info matches your prescription <strong>exactly</strong> to receive discounts.
      </p>

      <div className="grx-field">
        <label className="grx-field-label" htmlFor="grx-fname">Legal first name</label>
        <input
          id="grx-fname"
          className="grx-field-input"
          placeholder="Legal first name"
          value={formData.firstName}
          onChange={(e) => updateField('firstName', e.target.value)}
        />
      </div>

      <div className="grx-field">
        <label className="grx-field-label" htmlFor="grx-lname">Legal last name</label>
        <input
          id="grx-lname"
          className="grx-field-input"
          placeholder="Legal last name"
          value={formData.lastName}
          onChange={(e) => updateField('lastName', e.target.value)}
        />
      </div>

      <div className="grx-field" style={{ marginBottom: 20 }}>
        <label className="grx-field-label" htmlFor="grx-dob">Birthdate (MM/DD/YYYY)</label>
        <input
          id="grx-dob"
          className="grx-field-input"
          placeholder="MM/DD/YYYY"
          value={formData.dob}
          onChange={(e) => updateField('dob', e.target.value)}
        />
      </div>

      <button type="button" className="grx-btn-blue" onClick={onNext}>
        Continue
      </button>
    </div>
  );
}

export function GoodRxProfileZipSexStep({ formData, updateField, onNext }) {
  return (
    <div style={{ paddingTop: 20 }}>
      <h1 className="grx-h2" style={{ fontSize: 28, marginBottom: 8 }}>
        Complete profile
      </h1>
      <p className="grx-subtitle" style={{ marginBottom: 22 }}>
        We need a few more details for your treatment and prescriptions.
      </p>

      <div className="grx-field">
        <label className="grx-field-label" htmlFor="grx-zip">ZIP code</label>
        <input
          id="grx-zip"
          className="grx-field-input"
          value={formData.zip}
          onChange={(e) => updateField('zip', e.target.value)}
        />
      </div>
      <p className="grx-field-helper">Use the ZIP code for your current location</p>

      <div className="grx-field" style={{ marginBottom: 22 }}>
        <label className="grx-field-label" htmlFor="grx-sex">Biological sex</label>
        <select
          id="grx-sex"
          className="grx-field-select"
          value={formData.sex}
          onChange={(e) => updateField('sex', e.target.value)}
        >
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>

      <button type="button" className="grx-btn-primary" onClick={onNext}>
        Continue
      </button>
    </div>
  );
}

export function GoodRxConsentsStep({ formData, updateField, onNext }) {
  const canContinue = formData.consentHipaa && formData.consentWheel;

  return (
    <div style={{ paddingTop: 20 }}>
      <h1 className="grx-h2" style={{ fontSize: 28, marginBottom: 8 }}>
        Review and agree
      </h1>
      <p className="grx-subtitle" style={{ marginBottom: 22 }}>
        Please read and agree to the following terms before you continue.
      </p>

      <div className="grx-options-list">
        <button
          type="button"
          className={`grx-option-card ${formData.consentHipaa ? 'selected' : ''}`}
          onClick={() => updateField('consentHipaa', !formData.consentHipaa)}
        >
          <span className={`grx-checkbox-box ${formData.consentHipaa ? 'checked' : ''}`}>
            {formData.consentHipaa && <Check size={14} strokeWidth={3} />}
          </span>
          <span style={{ fontSize: 14 }}>
            I agree to the{' '}
            <span className="grx-link" onClick={(e) => e.stopPropagation()}>
              GoodRx HIPAA Authorization
            </span>
          </span>
        </button>

        <button
          type="button"
          className={`grx-option-card ${formData.consentWheel ? 'selected' : ''}`}
          onClick={() => updateField('consentWheel', !formData.consentWheel)}
        >
          <span className={`grx-checkbox-box ${formData.consentWheel ? 'checked' : ''}`}>
            {formData.consentWheel && <Check size={14} strokeWidth={3} />}
          </span>
          <span style={{ fontSize: 14, lineHeight: 1.45 }}>
            I agree to the{' '}
            <span className="grx-link" onClick={(e) => e.stopPropagation()}>GoodRx Care Direct Terms</span>, the{' '}
            <span className="grx-link" onClick={(e) => e.stopPropagation()}>Telehealth Consent</span>, and telehealth partner Wheel&apos;s{' '}
            <span className="grx-link" onClick={(e) => e.stopPropagation()}>Notice of Privacy Practices</span>,{' '}
            <span className="grx-link" onClick={(e) => e.stopPropagation()}>Terms of Use</span> and{' '}
            <span className="grx-link" onClick={(e) => e.stopPropagation()}>Privacy Policy</span>.
          </span>
        </button>
      </div>

      <button
        type="button"
        className="grx-btn-primary"
        disabled={!canContinue}
        onClick={onNext}
      >
        Continue
      </button>
    </div>
  );
}

export function GoodRxRoadmapStep({ stage, onNext }) {
  const headings = {
    1: {
      title: 'Great! Now a few questions',
      sub: 'First, answer health questions and see your treatment options.',
    },
    2: {
      title: 'Now, a quick ID check',
      sub: 'Upload your ID and a current photo to share with your healthcare team.',
    },
    3: {
      title: 'Finally, let’s get you set up',
      sub: 'Confirm your plan details and enter your payment information.',
    },
  };

  const stages = [
    { id: 1, label: 'Health history and treatment options', time: '1-2 minutes', icon: HeartHandshake },
    { id: 2, label: 'ID verification', time: '2 minutes', icon: CreditCard },
    { id: 3, label: 'Review and checkout', time: '1-2 minutes', icon: FileText },
  ];

  const copy = headings[stage];

  return (
    <div style={{ paddingTop: 12 }}>
      <h1 className="grx-h1">{copy.title}</h1>
      <p className="grx-subtitle" style={{ marginBottom: 26 }}>{copy.sub}</p>

      <div className="grx-timeline">
        {stages.map((item) => {
          const isDone = item.id < stage;
          const isActive = item.id === stage;
          const Icon = item.icon;
          return (
            <div key={item.id} className="grx-timeline-item">
              <div
                className={`grx-timeline-circle ${isActive ? 'active' : isDone ? 'done' : ''}`}
              >
                {isDone ? <Check size={18} /> : <Icon size={18} />}
              </div>
              <div>
                <div className={`grx-timeline-title ${!isActive ? 'muted' : ''}`}>
                  {item.label}
                </div>
                {isActive && <span className="grx-time-pill">{item.time}</span>}
              </div>
            </div>
          );
        })}
      </div>

      <button type="button" className="grx-btn-primary" onClick={onNext}>
        Continue
      </button>
    </div>
  );
}
