import React from 'react';

const RECENT_GLP1_OPTIONS = [
  { id: 'yes', label: 'Yes, I have' },
  { id: 'no', label: 'No, I have not' }
];

export default function EdenFrame2Medication({ selectedOption, onSelect, onNext }) {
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
          Have you taken a GLP-1 medication in the past 2 months?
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
          Example: Ozempic, Wegovy, Mounjaro, Zepbound, Saxenda
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {RECENT_GLP1_OPTIONS.map((option) => {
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
                backgroundColor: '#FFFFFF',
                border: isSelected ? '1.5px solid #1D1D1F' : '0.5px solid #DDDDDD',
                cursor: 'pointer',
                transition: 'border-color 150ms ease, box-shadow 150ms ease',
                boxShadow: isSelected ? '0 2px 8px rgba(29, 29, 31, 0.06)' : 'none'
              }}
            >
              <span
                style={{
                  fontSize: '16px',
                  fontWeight: 500,
                  lineHeight: 1.2,
                  color: '#1D1D1F'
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
                  backgroundColor: isSelected ? '#1D1D1F' : 'transparent',
                  border: isSelected ? '1.5px solid #1D1D1F' : '1.5px solid #CCCCCC',
                  transition: 'all 150ms ease'
                }}
              >
                {isSelected && (
                  <div
                    style={{
                      width: '9px',
                      height: '9px',
                      borderRadius: '9999px',
                      backgroundColor: '#FFFFFF'
                    }}
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
