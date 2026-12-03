import React from 'react';
import { Check } from 'lucide-react';

/**
 * Shared multi-select checkbox step layout for Eden intake screens.
 * Supports an exclusive 'none' option that clears other selections.
 */
export default function EdenCheckboxStep({
  title,
  subtitle,
  options,
  selectedValues = [],
  onChange,
  onNext
}) {
  const handleToggle = (id) => {
    if (id === 'none') {
      onChange(selectedValues.includes('none') ? [] : ['none']);
      return;
    }
    const withoutNone = selectedValues.filter((v) => v !== 'none');
    if (withoutNone.includes(id)) {
      onChange(withoutNone.filter((v) => v !== id));
    } else {
      onChange([...withoutNone, id]);
    }
  };

  const isValid = selectedValues.length > 0;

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
          {title}
        </h1>
        {subtitle && (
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
            {subtitle}
          </p>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {options.map((option) => {
          const isSelected = selectedValues.includes(option.id);
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => handleToggle(option.id)}
              style={{
                display: 'flex',
                width: '100%',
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
              <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, flex: 1 }}>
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
                {option.description && (
                  <p
                    style={{
                      margin: '4px 0 0',
                      fontSize: '13px',
                      fontWeight: 500,
                      lineHeight: 1.35,
                      color: isSelected ? 'rgba(255, 255, 255, 0.9)' : 'rgba(29, 29, 31, 0.65)'
                    }}
                  >
                    {option.description}
                  </p>
                )}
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
