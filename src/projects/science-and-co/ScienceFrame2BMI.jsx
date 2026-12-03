import React from 'react';

export default function ScienceFrame2BMI({
  weightLbs,
  heightFeet,
  heightInches,
  onChangeWeight,
  onChangeFeet,
  onChangeInches,
  onNext
}) {
  const numericOnly = (val) => val.replace(/[^0-9]/g, '');

  const w = parseFloat(weightLbs);
  const ft = parseFloat(heightFeet);
  const inches = parseFloat(heightInches || '0');
  const totalInches = (!Number.isNaN(ft) ? ft * 12 : 0) + (!Number.isNaN(inches) ? inches : 0);

  const hasValidInputs = !Number.isNaN(w) && w > 0 && !Number.isNaN(ft) && ft > 0 && totalInches > 0;
  const bmi = hasValidInputs ? (w / (totalInches * totalInches)) * 703 : null;
  const bmiFormatted = bmi !== null && Number.isFinite(bmi) ? bmi.toFixed(1) : null;
  const isEligible = bmi !== null && bmi >= 27;

  return (
    <div className="sco-step">
      <h1 className="sco-heading">Let&apos;s start by calculating your BMI</h1>
      <p className="sco-sub">BMI is one of many factors your clinician reviews.</p>

      <div style={{ marginTop: '32px' }}>
        <label className="sco-field" htmlFor="sco-weight">
          <span className="sco-field__label">Weight</span>
          <input
            id="sco-weight"
            type="tel"
            inputMode="numeric"
            className="sco-field__input"
            placeholder="200"
            maxLength={3}
            value={weightLbs}
            onChange={(e) => onChangeWeight(numericOnly(e.target.value))}
          />
          <span className="sco-field__suffix">lbs</span>
        </label>
      </div>

      <div style={{ marginTop: '16px' }}>
        <p className="sco-field__hint">Enter your height</p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
            marginTop: '16px'
          }}
        >
          <label className="sco-field" htmlFor="sco-height-ft">
            <span className="sco-field__label">Feet</span>
            <input
              id="sco-height-ft"
              type="tel"
              inputMode="numeric"
              className="sco-field__input"
              placeholder="5"
              maxLength={1}
              value={heightFeet}
              onChange={(e) => onChangeFeet(numericOnly(e.target.value))}
            />
            <span className="sco-field__suffix">ft</span>
          </label>

          <label className="sco-field" htmlFor="sco-height-in">
            <span className="sco-field__label">Inches</span>
            <input
              id="sco-height-in"
              type="tel"
              inputMode="numeric"
              className="sco-field__input"
              placeholder="8"
              maxLength={2}
              value={heightInches}
              onChange={(e) => {
                const clean = numericOnly(e.target.value);
                if (clean === '' || parseInt(clean, 10) <= 11) {
                  onChangeInches(clean);
                }
              }}
            />
            <span className="sco-field__suffix">in</span>
          </label>
        </div>
      </div>

      {bmiFormatted && (
        <div style={{ textAlign: 'center', marginTop: '64px' }}>
          <div className={`sco-bmi__value ${isEligible ? 'sco-bmi__value--eligible' : 'sco-bmi__value--below'}`}>
            {bmiFormatted}
          </div>
          <div className="sco-bmi__label">BMI</div>
          <div
            className={`sco-bmi__status ${isEligible ? 'sco-bmi__status--eligible' : 'sco-bmi__status--below'}`}
            role="status"
            aria-live="polite"
          >
            {isEligible
              ? "You're likely to be approved for medication"
              : 'A BMI of 27+ is typically required for medication'}
          </div>
        </div>
      )}

      <div style={{ marginTop: '64px' }}>
        <button
          type="button"
          className={`sco-btn${!hasValidInputs ? ' sco-btn--disabled' : ''}`}
          disabled={!hasValidInputs}
          onClick={onNext}
        >
          Continue <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </div>
  );
}
