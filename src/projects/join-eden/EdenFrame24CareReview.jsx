import React, { useEffect, useState } from 'react';
import doctorBennettImg from '../../assets/eden/dr-matthew-bennett.png';

const REVIEW_STEPS = [
  'Reviewing your health history and goals',
  'Checking provider availability in your state',
  "Checking Eden's pharmacy availability",
  'Finalizing your results'
];

const GRADIENT = 'linear-gradient(90deg, #9a6ae4 0%, #d06ce9 25%, #fc76df 50%, #fd96a1 75%, #ffb961 100%)';

export default function EdenFrame24CareReview({ onComplete }) {
  const [widths, setWidths] = useState([100, 100, 100, 18]);

  useEffect(() => {
    const timers = [
      setTimeout(() => setWidths([100, 100, 100, 100]), 600),
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 2200)
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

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
      <p
        style={{
          margin: '0 0 20px',
          fontWeight: 700,
          fontSize: '16px',
          color: '#1D1D1F',
          letterSpacing: '-0.32px'
        }}
      >
        Almost there
      </p>

      <div style={{ marginBottom: '26px' }}>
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
          Preparing your care review
        </h1>
      </div>

      <div
        style={{
          borderRadius: '26px',
          border: '1px solid rgba(29, 29, 31, 0.15)',
          backgroundColor: 'rgba(255, 255, 255, 0.75)',
          padding: '24px'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {REVIEW_STEPS.map((label, idx) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <p style={{ margin: 0, fontWeight: 700, fontSize: '14px', color: '#1D1D1F' }}>
                {label}
              </p>
              <div
                style={{
                  height: '7px',
                  width: '100%',
                  overflow: 'hidden',
                  borderRadius: '9999px',
                  backgroundColor: '#f4f4f4'
                }}
              >
                <div
                  style={{
                    height: '100%',
                    borderRadius: '9999px',
                    backgroundImage: GRADIENT,
                    width: `${widths[idx]}%`,
                    transition: 'width 800ms linear'
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            position: 'relative',
            marginTop: '24px',
            aspectRatio: '300 / 247.546',
            width: '100%',
            overflow: 'hidden',
            borderRadius: '3px'
          }}
        >
          <img
            src={doctorBennettImg}
            alt="Eden Physician"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'top',
              display: 'block'
            }}
          />
        </div>
      </div>
    </div>
  );
}
