import React from 'react';
import { Check } from 'lucide-react';

const TIMEFRAME_OPTIONS = [
  { id: '1-3-months', label: '1-3 months' },
  { id: '3-6-months', label: '3-6 months' },
  { id: 'provider-guidance', label: 'Get provider guidance' }
];

export default function EdenFrame5GoalWeight({
  goalWeight,
  goalTimeframe,
  onChangeWeight,
  onSelectTimeframe,
  onNext
}) {
  const isValid = (parseFloat(goalWeight) || 0) > 0 && Boolean(goalTimeframe);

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
          What are your current weight loss goals?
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
          It’s okay if you’re not sure yet. An estimate helps your provider understand your plan.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <label
            htmlFor="eden-goal-weight"
            style={{
              fontWeight: 700,
              fontSize: '16px',
              color: '#1D1D1F',
              lineHeight: 1.2
            }}
          >
            Goal weight
          </label>
          <div style={{ position: 'relative' }}>
            <input
              id="eden-goal-weight"
              type="number"
              inputMode="numeric"
              min="1"
              max="1000"
              placeholder="0"
              value={goalWeight}
              onChange={(e) => onChangeWeight(e.target.value)}
              style={{
                width: '100%',
                fontSize: '16px',
                fontWeight: 400,
                lineHeight: '24px',
                textAlign: 'left',
                padding: '12px 52px 12px 16px',
                borderRadius: '12px',
                border: '1.5px solid #E5E5E5',
                backgroundColor: '#F9F8F6',
                color: '#1D1D1F',
                outline: 'none',
                boxSizing: 'border-box'
              }}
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

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '4px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label
              style={{
                fontWeight: 700,
                fontSize: '16px',
                color: '#1D1D1F',
                lineHeight: 1.2
              }}
            >
              Goal timeframe
            </label>
            <p style={{ margin: 0, fontSize: '14px', color: '#1D1D1F' }}>
              When would you ideally like to reach your goal?
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {TIMEFRAME_OPTIONS.map((option) => {
              const isSelected = goalTimeframe === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onSelectTimeframe(option.id)}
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
                    cursor: 'pointer',
                    transition: 'background-color 150ms ease'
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
                      color: '#1D1D1F',
                      transition: 'all 150ms ease'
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
            opacity: isValid ? 1 : 0.5,
            transition: 'opacity 150ms ease'
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
