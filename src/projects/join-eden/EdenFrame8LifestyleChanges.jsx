import React from 'react';
import { Check } from 'lucide-react';

const LIFESTYLE_OPTIONS = [
  { id: 'no', label: 'No, not at all' },
  { id: 'yes-active', label: 'Yes, actively managing' },
  { id: 'yes-somewhat', label: 'Yes, somewhat managing' }
];

export default function EdenFrame8LifestyleChanges({ selectedOption, onSelect, onNext }) {
  const handleChoose = (id) => {
    onSelect(id);
    if (onNext) {
      setTimeout(() => onNext(id), 150);
    }
  };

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
      <div style={{ marginBottom: '30px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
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
          Are you currently making food, movement, or lifestyle changes to support your weight goals?
        </h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {LIFESTYLE_OPTIONS.map((option) => {
          const isSelected = selectedOption === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => handleChoose(option.id)}
              style={{
                display: 'flex',
                width: '100%',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                textAlign: 'left',
                outline: 'none',
                borderRadius: '15px',
                padding: '16px 20px',
                backgroundColor: isSelected ? '#1D1D1F' : '#FFFFFF',
                border: isSelected ? 'none' : '0.5px solid #DDDDDD',
                cursor: 'pointer'
              }}
            >
              <span
                style={{
                  fontSize: '16px',
                  fontWeight: 500,
                  lineHeight: 1.2,
                  color: isSelected ? '#FFFFFF' : '#1D1D1F'
                }}
              >
                {option.label}
              </span>

              <div
                style={{
                  width: '25px',
                  height: '25px',
                  borderRadius: '9999px',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: isSelected ? '#FFFFFF' : 'transparent',
                  border: isSelected ? 'none' : '1.5px solid #CCCCCC',
                  color: '#1D1D1F'
                }}
              >
                {isSelected && <Check size={15} strokeWidth={2} />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
