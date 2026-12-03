import React from 'react';
import { Check } from 'lucide-react';

const HEALTH_IMPACT_OPTIONS = [
  { id: 'no', label: 'No' },
  { id: 'yes-last-year', label: 'Yes, within the last year' },
  { id: 'yes-1-5-years', label: 'Yes, 1-5 years ago' },
  { id: 'yes-over-5-years', label: 'Yes, more than 5 years ago' },
  { id: 'unsure', label: 'Unsure' }
];

export default function EdenFrame7WeightHealth({ selectedOption, onSelect, onNext }) {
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
          Has a doctor ever told you that your weight may affect your health?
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
          If you’re not sure, select “Unsure.”
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {HEALTH_IMPACT_OPTIONS.map((option) => {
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
