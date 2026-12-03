import React from 'react';
import { Check } from 'lucide-react';

const LAST_DOSE_OPTIONS = [
  { id: 'past-week', label: 'Within the past week' },
  { id: 'past-2-4-weeks', label: 'Within the past 2-4 weeks' },
  { id: 'over-a-month', label: 'It has been over a month' }
];

export default function EdenFrame20LastPrescribedMed({
  selectedOption,
  doseReductionAgreed,
  onSelect,
  onToggleAgreement,
  onNext
}) {
  const needsAgreement = selectedOption === 'over-a-month';

  const handleChoose = (id) => {
    onSelect(id);
    if (id !== 'over-a-month' && onNext) {
      setTimeout(() => onNext(id), 150);
    }
  };

  return (
    <div
      style={{
        maxWidth: '520px',
        width: '100%',
        margin: '0 auto',
        padding: '20px 20px 24px',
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
          When did you last take your prescribed weight loss medication?
        </h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {LAST_DOSE_OPTIONS.map((option) => {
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

        {needsAgreement && (
          <>
            <div
              style={{
                borderRadius: '15px',
                backgroundColor: '#FFFFFF',
                border: '0.5px solid #DDDDDD',
                padding: '18px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
              }}
            >
              <div style={{ fontSize: '15.5px', fontWeight: 600, color: '#1D1D1F' }}>
                Your provider may restart your treatment at a lower dose.
              </div>
              <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.45, color: '#71717A' }}>
                These medications gradually build up in your system. Since you’ve been off this medication for an extended period, it’s safest to restart at the starter dose and titrate back up. Restarting at a high dose after a break can cause significant side effects, sometimes requiring emergency care or hospitalization.
              </p>
            </div>

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '12px',
                color: '#1D1D1F',
                cursor: 'pointer',
                userSelect: 'none'
              }}
            >
              <input
                type="checkbox"
                checked={doseReductionAgreed}
                onChange={(e) => onToggleAgreement(e.target.checked)}
                style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
              />
              <span
                aria-hidden="true"
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '4px',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: doseReductionAgreed ? '#1D1D1F' : '#FFFFFF',
                  border: doseReductionAgreed ? '2px solid #1D1D1F' : '2px solid rgba(113, 113, 122, 0.35)',
                  color: '#FFFFFF'
                }}
              >
                {doseReductionAgreed && <Check size={13} strokeWidth={3} />}
              </span>
              <span>I understand and agree to the dose reduction</span>
            </label>
          </>
        )}

        <div
          style={{
            borderRadius: '15px',
            padding: '20px',
            backgroundColor: '#CDE0C5',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}
        >
          <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.3, color: '#1D1D1F' }}>
            Please have your current weight-loss medication details available, including the medication name, most recent dose, and when you last took it.
          </p>
          <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.3, color: '#1D1D1F' }}>
            Accurate information helps your doctor safely determine whether to continue, increase, decrease, or restart your treatment.
          </p>
          <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.3, color: '#1D1D1F' }}>
            After your information is sent to the doctor, please check your messages regularly so your care team can contact you with any questions or treatment updates.
          </p>
        </div>
      </div>

      {needsAgreement && (
        <div style={{ marginTop: 'auto', paddingTop: '24px' }}>
          <button
            type="button"
            disabled={!doseReductionAgreed}
            onClick={() => onNext && onNext(selectedOption)}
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
              cursor: doseReductionAgreed ? 'pointer' : 'not-allowed',
              opacity: doseReductionAgreed ? 1 : 0.5
            }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
