import React from 'react';

export default function RxSaludableFrame3BMI({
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
  const inc = parseFloat(heightInches || '0');
  const totalInches = (!Number.isNaN(ft) ? ft * 12 : 0) + (!Number.isNaN(inc) ? inc : 0);
  const isValid = !Number.isNaN(w) && w > 0 && !Number.isNaN(ft) && ft > 0 && totalInches > 0;
  const bmi = isValid ? ((w / (totalInches * totalInches)) * 703).toFixed(2) : '--';

  return (
    <div className="rxs-container">
      <h1 className="rxs-heading">Great! Now let&apos;s calculate your BMI</h1>
      <p className="rxs-sub" style={{ marginBottom: '12px' }}>
        Enter your height and weight below.
      </p>
      <p style={{ fontSize: '13.5px', color: '#6b7280', margin: '0 0 28px', textAlign: 'center' }}>
        Let&apos;s calculate your BMI to make sure you&apos;re a good candidate for medical weight loss.
      </p>

      {/* Circular BMI Display */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '28px' }}>
        <div
          style={{
            width: '140px',
            height: '140px',
            borderRadius: '9999px',
            border: '2px solid #e5e7eb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '36px',
            fontWeight: 500,
            color: '#111827',
            background: '#ffffff'
          }}
        >
          {bmi}
        </div>
      </div>

      {/* Weight Input */}
      <div className="rxs-input-wrap" style={{ marginBottom: '14px' }}>
        <input
          type="tel"
          inputMode="numeric"
          maxLength={3}
          className="rxs-input"
          placeholder="200"
          value={weightLbs}
          onChange={(e) => onChangeWeight(numericOnly(e.target.value))}
        />
        <span style={{ fontSize: '13.5px', color: '#4b5563', fontWeight: 500 }}>lbs</span>
      </div>

      {/* Height Inputs */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '24px' }}>
        <div className="rxs-input-wrap">
          <input
            type="tel"
            inputMode="numeric"
            maxLength={1}
            className="rxs-input"
            placeholder="5"
            value={heightFeet}
            onChange={(e) => onChangeFeet(numericOnly(e.target.value))}
          />
          <span style={{ fontSize: '13.5px', color: '#4b5563', fontWeight: 500 }}>Feet</span>
        </div>
        <div className="rxs-input-wrap">
          <input
            type="tel"
            inputMode="numeric"
            maxLength={2}
            className="rxs-input"
            placeholder="8"
            value={heightInches}
            onChange={(e) => {
              const clean = numericOnly(e.target.value);
              if (clean === '' || parseInt(clean, 10) <= 11) {
                onChangeInches(clean);
              }
            }}
          />
          <span style={{ fontSize: '13.5px', color: '#4b5563', fontWeight: 500 }}>Inches</span>
        </div>
      </div>

      <button type="button" className="rxs-btn" disabled={!isValid} onClick={onNext}>
        Next
      </button>
    </div>
  );
}
