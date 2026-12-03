import React from 'react';
import { Calendar, Check } from 'lucide-react';

const SEX_OPTIONS = [
  { id: 'male', label: 'Male' },
  { id: 'female', label: 'Female' }
];

function formatDobInput(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

export default function EdenFrame6Eligibility({
  dob,
  sex,
  onChangeDob,
  onSelectSex,
  onNext
}) {
  const isValid = /^\d{2}\/\d{2}\/\d{4}$/.test(dob || '') && Boolean(sex);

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
          Let’s confirm a few basics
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
          Required for your provider to safely review your case
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <label
            htmlFor="eden-dob"
            style={{
              fontWeight: 700,
              fontSize: '16px',
              color: '#1D1D1F',
              lineHeight: 1.2
            }}
          >
            Date of birth
          </label>
          <div style={{ position: 'relative' }}>
            <div
              style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#71717A',
                pointerEvents: 'none',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <Calendar size={16} />
            </div>
            <input
              id="eden-dob"
              type="text"
              inputMode="numeric"
              autoComplete="bday"
              placeholder="MM/DD/YYYY"
              maxLength={10}
              value={dob}
              onChange={(e) => onChangeDob(formatDobInput(e.target.value))}
              style={{
                width: '100%',
                fontSize: '16px',
                fontWeight: 400,
                lineHeight: '24px',
                textAlign: 'left',
                padding: '12px 16px 12px 40px',
                borderRadius: '12px',
                border: '1.5px solid #E5E5E5',
                backgroundColor: '#F9F8F6',
                color: '#1D1D1F',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <label
            style={{
              fontWeight: 700,
              fontSize: '16px',
              color: '#1D1D1F',
              lineHeight: 1.25
            }}
          >
            What was your sex assigned at birth? Your provider uses this to personalize your care.
          </label>

          <div style={{ display: 'flex', flexDirection: 'row', gap: '12px' }}>
            {SEX_OPTIONS.map((option) => {
              const isSelected = sex === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onSelectSex(option.id)}
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    textAlign: 'left',
                    outline: 'none',
                    borderRadius: '15px',
                    padding: '18px 20px',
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
      </div>

      <div style={{ marginTop: 'auto', paddingTop: '24px', paddingBottom: '20px' }}>
        <button
          type="button"
          disabled={!isValid}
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
            cursor: isValid ? 'pointer' : 'not-allowed',
            opacity: isValid ? 1 : 0.5
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
