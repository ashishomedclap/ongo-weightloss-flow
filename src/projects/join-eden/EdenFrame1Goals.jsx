import React from 'react';
import healthGoalsImg from '../../assets/eden/health-goals-image.png';

const GLP1_OPTIONS = [
  {
    id: 'standard',
    label: 'Weight loss (standard dose GLP-1)',
    description: 'Your dose may be adjusted over time.'
  },
  {
    id: 'microdose',
    label: 'Microdose (lower dose GLP-1)',
    description: 'A consistent lower dose without scheduled increases.'
  }
];

export default function EdenFrame1Goals({ selectedOption, onSelect, onNext }) {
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
          Which GLP-1 option fits your goals?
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
          Choose one. Your provider will confirm what is appropriate.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div
          style={{
            position: 'relative',
            margin: '0 auto 24px',
            width: '100%',
            maxWidth: '235px',
            height: '235px',
            borderRadius: '8px',
            overflow: 'hidden'
          }}
        >
          <img
            src={healthGoalsImg}
            alt="Which GLP-1 option fits your goals"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block'
            }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {GLP1_OPTIONS.map((option) => {
            const isSelected = selectedOption === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelect(option.id)}
                style={{
                  display: 'flex',
                  width: '100%',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  textAlign: 'left',
                  outline: 'none',
                  borderRadius: '15px',
                  padding: '14px 20px',
                  backgroundColor: '#FFFFFF',
                  border: isSelected ? '1.5px solid #1D1D1F' : '0.5px solid #DDDDDD',
                  cursor: 'pointer',
                  transition: 'border-color 150ms ease, box-shadow 150ms ease',
                  boxShadow: isSelected ? '0 2px 8px rgba(29, 29, 31, 0.06)' : 'none'
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, flex: 1 }}>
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
                  <p
                    style={{
                      margin: '4px 0 0',
                      fontSize: '13px',
                      fontWeight: 400,
                      lineHeight: 1.4,
                      color: 'rgba(29, 29, 31, 0.65)'
                    }}
                  >
                    {option.description}
                  </p>
                </div>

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

      <div style={{ marginTop: 'auto', paddingTop: '24px', paddingBottom: '20px' }}>
        <button
          type="button"
          disabled={!selectedOption}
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
            cursor: selectedOption ? 'pointer' : 'not-allowed',
            opacity: selectedOption ? 1 : 0.5,
            transition: 'opacity 150ms ease, filter 150ms ease'
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
