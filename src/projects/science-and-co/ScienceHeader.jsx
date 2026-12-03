import React from 'react';
import { ChevronLeft } from 'lucide-react';
import scienceLogoSvg from '../../assets/science-and-co/primary.svg';

export function ScienceLogo({ height = 36 }) {
  return (
    <img
      src={scienceLogoSvg}
      alt="Science & Co"
      style={{
        height: `${height}px`,
        maxWidth: '160px',
        width: 'auto',
        objectFit: 'contain',
        display: 'block'
      }}
    />
  );
}

export default function ScienceHeader({
  currentStepNumber = 1,
  totalSteps = 11,
  onBack
}) {
  const pct = Math.min(100, Math.max(0, (currentStepNumber / totalSteps) * 100));

  return (
    <div style={{ width: '100%' }}>
      {/* Logo Header */}
      <div style={{ width: '95%', maxWidth: '1000px', margin: '0 auto', padding: '13px 0' }}>
        <div
          style={{
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '180px',
            height: '40px'
          }}
        >
          <ScienceLogo height={36} />
        </div>
      </div>

      {/* Progress Bar Row */}
      <div
        style={{
          width: '100%',
          maxWidth: '600px',
          margin: '30px auto',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          padding: '0 16px',
          boxSizing: 'border-box'
        }}
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '28px',
            height: '28px',
            padding: 0,
            border: 'none',
            borderRadius: '8px',
            background: 'transparent',
            color: '#264653',
            cursor: 'pointer',
            flexShrink: 0
          }}
        >
          <ChevronLeft size={16} strokeWidth={2} />
        </button>

        <div
          style={{
            flex: '1 1 0%',
            minWidth: 0,
            height: '8px',
            borderRadius: '232px',
            overflow: 'hidden',
            background: 'rgba(3, 98, 254, 0.24)',
            position: 'relative'
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: '100%',
              width: `${pct}%`,
              borderRadius: '232px',
              background: '#0362fe',
              transition: 'width 0.3s ease'
            }}
          />
        </div>

        <span className="sco-stepcount">
          {currentStepNumber} of {totalSteps}
        </span>
      </div>
    </div>
  );
}
