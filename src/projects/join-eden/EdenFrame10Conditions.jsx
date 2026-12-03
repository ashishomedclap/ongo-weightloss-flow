import React from 'react';
import { Check } from 'lucide-react';

const CONDITION_OPTIONS = [
  { id: 'none', label: 'None of these apply' },
  { id: 'hypertension', label: 'Hypertension' },
  { id: 'sleep-apnea', label: 'Sleep apnea' },
  { id: 'osteoarthritis', label: 'Osteoarthritis or mobility issues impacted by body weight' },
  { id: 'gerd', label: 'Gastroesophageal reflux disease related to body weight' },
  { id: 'pcos', label: 'Polycystic ovary syndrome (PCOS) with insulin resistance' },
  { id: 'liver-disease', label: 'Liver disease or conditions like NAFLD' },
  { id: 'heart-disease', label: 'Heart disease or conditions that affect the heart' },
  { id: 'metabolic-syndrome', label: 'Metabolic syndrome' },
  { id: 'ckd-3b', label: 'Chronic kidney disease stage 3b or greater' },
  { id: 'siadh', label: 'Syndrome of inappropriate antidiuretic hormone' },
  { id: 'thyroid', label: 'Hypothyroidism, hyperthyroidism or thyroid issues' },
  { id: 'heart-failure', label: 'Heart failure or heart-related hospitalization in the last 12 months' }
];

export default function EdenFrame10Conditions({ selectedConditions = [], onChange, onNext }) {
  const handleToggle = (id) => {
    if (id === 'none') {
      onChange(selectedConditions.includes('none') ? [] : ['none']);
      return;
    }
    const withoutNone = selectedConditions.filter((c) => c !== 'none');
    if (withoutNone.includes(id)) {
      onChange(withoutNone.filter((c) => c !== id));
    } else {
      onChange([...withoutNone, id]);
    }
  };

  const isValid = selectedConditions.length > 0;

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
          Conditions you have been diagnosed with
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
          These help a provider understand your health right now.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {CONDITION_OPTIONS.map((option) => {
          const isSelected = selectedConditions.includes(option.id);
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
