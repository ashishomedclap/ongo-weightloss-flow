import React from 'react';

const BMI_ARC_PATH =
  'M 66.50,21.54 L 60.90,23.12 L 55.47,25.24 L 50.27,27.88 L 45.36,31.01 L 40.77,34.60 L 36.55,38.62 L 32.74,43.03 L 29.38,47.79 L 26.49,52.85 L 24.11,58.17 L 22.26,63.70 L 20.95,69.37 L 20.20,75.15 L 20.01,80.98 L 20.39,86.79 L 21.33,92.54 L 22.82,98.18 L 24.85,103.64 L 27.40,108.87 L 30.45,113.84 L 33.97,118.49 L 37.92,122.77 L 42.27,126.65 L 46.97,130.09 L 51.99,133.06 L 57.26,135.53 L 62.76,137.47 L 68.41,138.87 L 74.18,139.72 L 80.00,140.00 L 85.82,139.72 L 91.59,138.87 L 97.24,137.47 L 102.74,135.53 L 108.01,133.06 L 113.03,130.09 L 117.73,126.65 L 122.08,122.77 L 126.03,118.49 L 129.55,113.84 L 132.60,108.87 L 135.15,103.64 L 137.18,98.18 L 138.67,92.54 L 139.61,86.79 L 139.99,80.98 L 139.80,75.15 L 139.05,69.37 L 137.74,63.70 L 135.89,58.17 L 133.51,52.85 L 130.62,47.79 L 127.26,43.03 L 123.45,38.62 L 119.23,34.60 L 114.64,31.01 L 109.73,27.88 L 104.53,25.24 L 99.10,23.12 L 93.50,21.54';

const inputStyle = {
  width: '100%',
  fontSize: '16px',
  fontWeight: 400,
  lineHeight: '24px',
  textAlign: 'left',
  padding: '12px 44px 12px 16px',
  borderRadius: '12px',
  border: '1.5px solid #E5E5E5',
  backgroundColor: '#F9F8F6',
  color: '#1D1D1F',
  outline: 'none',
  boxSizing: 'border-box'
};

export default function EdenFrame3BMI({
  heightFeet,
  heightInches,
  weightLbs,
  onChange,
  onNext
}) {
  const ft = parseInt(heightFeet, 10) || 0;
  const inches = parseInt(heightInches, 10) || 0;
  const lbs = parseFloat(weightLbs) || 0;
  const totalInches = ft * 12 + inches;

  const hasValidBmi = totalInches > 0 && lbs >= 50;
  const bmi = hasValidBmi ? (lbs / (totalInches * totalInches)) * 703 : null;
  const bmiDisplay = bmi ? bmi.toFixed(1) : null;

  // Map BMI 15..45 onto 8%..92% along the track; default 50% when empty
  const sliderPercent = bmi
    ? Math.max(8, Math.min(92, ((bmi - 15) / 30) * 84 + 8))
    : 50;

  const getBmiCategory = (val) => {
    if (!val) return '';
    if (val < 18.5) return 'Underweight';
    if (val < 25) return 'Normal weight';
    if (val < 30) return 'Overweight';
    return 'Obesity';
  };

  return (
    <div
      style={{
        maxWidth: '520px',
        width: '100%',
        margin: '0 auto',
        padding: '20px 20px 0',
        display: 'flex',
        flexDirection: 'column',
        flex: 1
      }}
    >
      <div style={{ marginBottom: '26px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h1
          style={{
            fontSize: '24px',
            fontWeight: 700,
            lineHeight: 1.4,
            letterSpacing: 0,
            color: '#1D1D1F',
            textAlign: 'left',
            margin: 0
          }}
        >
          Enter your height and weight
        </h1>
        <p
          style={{
            fontSize: '16px',
            fontWeight: 500,
            lineHeight: 1.2,
            letterSpacing: 0,
            color: '#1D1D1F',
            textAlign: 'left',
            margin: 0
          }}
        >
          This helps your provider calculate your BMI and confirm your care plan
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <label
            style={{
              fontWeight: 700,
              fontSize: '16px',
              color: '#1D1D1F',
              lineHeight: 1.2
            }}
          >
            Height
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ position: 'relative' }}>
              <input
                type="number"
                inputMode="numeric"
                min="3"
                max="8"
                placeholder="0"
                value={heightFeet}
                onChange={(e) => onChange('heightFeet', e.target.value)}
                style={inputStyle}
              />
              <span
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontSize: '14px',
                  color: '#71717A',
                  pointerEvents: 'none'
                }}
              >
                ft
              </span>
            </div>

            <div style={{ position: 'relative' }}>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                max="11"
                placeholder="0"
                value={heightInches}
                onChange={(e) => onChange('heightInches', e.target.value)}
                style={inputStyle}
              />
              <span
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontSize: '14px',
                  color: '#71717A',
                  pointerEvents: 'none'
                }}
              >
                in
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <label
            htmlFor="eden-weight"
            style={{
              fontWeight: 700,
              fontSize: '16px',
              color: '#1D1D1F',
              lineHeight: 1.2
            }}
          >
            Weight
          </label>
          <div style={{ position: 'relative' }}>
            <input
              id="eden-weight"
              type="number"
              inputMode="numeric"
              min="50"
              max="999"
              placeholder="0"
              value={weightLbs}
              onChange={(e) => onChange('weightLbs', e.target.value)}
              style={{ ...inputStyle, paddingRight: '52px' }}
            />
            <span
              style={{
                position: 'absolute',
                right: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '14px',
                color: '#71717A',
                pointerEvents: 'none'
              }}
            >
              lbs
            </span>
          </div>
        </div>

        {/* BMI Gauge Card */}
        <div
          style={{
            width: '100%',
            borderRadius: '24px',
            padding: '20px',
            backgroundColor: 'rgba(255, 255, 255, 0.75)',
            border: '0.5px solid rgba(29, 29, 31, 0.15)',
            boxSizing: 'border-box'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'relative', width: '160px', height: '160px' }}>
              <svg width="160" height="160" viewBox="0 0 160 160" overflow="visible">
                <defs>
                  <linearGradient id="eden-bmi-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#996ae4" />
                    <stop offset="50%" stopColor="#fb6fec" />
                    <stop offset="100%" stopColor="#ffba60" />
                  </linearGradient>
                </defs>
                <path
                  d={BMI_ARC_PATH}
                  fill="none"
                  stroke={bmi ? 'url(#eden-bmi-gradient)' : '#d9d9d9'}
                  strokeWidth="18"
                  strokeLinecap="round"
                />
              </svg>
              {bmiDisplay && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <span style={{ fontSize: '28px', fontWeight: 700, color: '#1D1D1F', lineHeight: 1 }}>
                    {bmiDisplay}
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: 500, color: 'rgba(29, 29, 31, 0.6)', marginTop: '4px' }}>
                    {getBmiCategory(bmi)}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div style={{ marginTop: '12px' }}>
            <div style={{ position: 'relative', height: '20px' }}>
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  height: '7px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  borderRadius: '9999px',
                  backgroundColor: '#d9d9d9'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: `${sliderPercent}%`,
                  top: '50%',
                  width: '20px',
                  height: '20px',
                  borderRadius: '9999px',
                  backgroundColor: '#1D1D1F',
                  boxShadow: '0 1px 4px rgba(0, 0, 0, 0.25)',
                  transform: 'translate(-50%, -50%)',
                  transition: 'left 200ms ease'
                }}
              />
            </div>
          </div>

          <p
            style={{
              margin: '16px 0 0',
              textAlign: 'center',
              fontSize: '13px',
              color: 'rgba(29, 29, 31, 0.6)'
            }}
          >
            A provider considers this alongside your health history.
          </p>
        </div>
      </div>

      <div style={{ marginTop: 'auto', paddingTop: '24px', paddingBottom: '20px' }}>
        <button
          type="button"
          disabled={!hasValidBmi}
          onClick={onNext}
          style={{
            width: '100%',
            padding: '16px',
            borderRadius: '24px',
            border: 'none',
            backgroundColor: '#1D1D1F',
            color: '#FFFFFF',
            fontSize: '16px',
            fontWeight: 500,
            lineHeight: '24px',
            cursor: hasValidBmi ? 'pointer' : 'not-allowed',
            opacity: hasValidBmi ? 1 : 0.5,
            transition: 'opacity 150ms ease'
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
