import React from 'react';

function formatDobInput(raw) {
  const digits = raw.replace(/[^0-9]/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

export default function ScienceFrame3Details({
  dob,
  sex,
  onChangeDob,
  onSelectSex,
  onNext
}) {
  const isValid = dob.length === 10 && (sex === 'Female' || sex === 'Male');

  return (
    <div className="sco-step">
      <h1 className="sco-heading">A few quick details about you</h1>
      <p className="sco-sub">This helps us match you with a licensed clinician in your state.</p>

      <div style={{ marginTop: '32px' }}>
        <div>
          <label className="sco-field" htmlFor="sco-dob">
            <span className="sco-field__label">Date of birth</span>
            <input
              id="sco-dob"
              type="text"
              inputMode="numeric"
              autoComplete="bday"
              name="bday"
              className="sco-field__input"
              placeholder="MM/DD/YYYY"
              maxLength={10}
              aria-describedby="sco-dob-hint"
              value={dob}
              onChange={(e) => onChangeDob(formatDobInput(e.target.value))}
            />
          </label>
          <p id="sco-dob-hint" className="sco-field__hint" style={{ marginTop: '8px' }}>
            Month / day / year, e.g. 08/24/1990
          </p>
        </div>
      </div>

      <div style={{ marginTop: '40px' }}>
        <h2 className="sco-subheading">What sex were you assigned at birth?</h2>
        <p className="sco-sub">This is used for medication safety, not identity.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '24px' }}>
          <button
            type="button"
            onClick={() => onSelectSex('Female')}
            className={`sco-option sco-option--icon${sex === 'Female' ? ' sco-option--selected' : ''}`}
          >
            <span>Female</span>
            <svg
              className="sco-option__icon"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <circle cx="12" cy="9" r="5" />
              <path d="M12 14v7M9 18.5h6" strokeLinecap="round" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => onSelectSex('Male')}
            className={`sco-option sco-option--icon${sex === 'Male' ? ' sco-option--selected' : ''}`}
          >
            <span>Male</span>
            <svg
              className="sco-option__icon"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <circle cx="10" cy="14" r="5" />
              <path d="M14.5 9.5L20 4M20 4h-5M20 4v5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div style={{ marginTop: '40px' }}>
        <button
          type="button"
          className={`sco-btn${!isValid ? ' sco-btn--disabled' : ''}`}
          disabled={!isValid}
          onClick={onNext}
        >
          Continue <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </div>
  );
}
