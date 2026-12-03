import React, { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

const CONSENT_PARAGRAPHS = [
  'The traditional use of weight loss medications is for individuals with a BMI of 30 and above or to those who are overweight who have associated health conditions.',
  'Using it for someone with a BMI range (27-29) without an accompanying health condition is termed "off-label"',
  'Using a medication "off-label" refers to the practice of prescribing a drug for a purpose, age group, dosage, or form of administration that is not included in the approved labeling by regulatory agencies like the U.S. Food and Drug Administration (FDA). While a medication undergoes rigorous testing for specific uses before receiving approval, healthcare providers may discover through clinical experience or research that it can be effective for treating other conditions. There may be benefits such as weight reduction for individuals within your range.',
  "If you agree to this off-label use, it's crucial to follow the prescribed regimen and report any concerns. Please discuss any questions with us."
];

export default function EdenFrame4BmiConsent({ consented, onToggle, onNext }) {
  const [isOpen, setIsOpen] = useState(true);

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
          BMI Consent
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
          Please read the following for more information about this product and its potential side effects
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div
          style={{
            borderRadius: '15px',
            border: '1px solid rgba(229, 229, 229, 0.85)',
            backgroundColor: 'rgba(255, 255, 255, 0.75)',
            overflow: 'hidden'
          }}
        >
          <button
            type="button"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              padding: '14px 16px',
              background: 'transparent',
              border: 'none',
              textAlign: 'left',
              fontSize: '16px',
              fontWeight: 500,
              color: '#1D1D1F',
              cursor: 'pointer'
            }}
          >
            <span>BMI Consent</span>
            <span
              style={{
                width: '20px',
                height: '20px',
                borderRadius: '9999px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                backgroundColor: isOpen ? '#1D1D1F' : 'transparent',
                border: isOpen ? '1px solid transparent' : '1px solid #1D1D1F',
                color: isOpen ? '#FFFFFF' : '#1D1D1F',
                transition: 'all 150ms ease'
              }}
            >
              <ChevronDown
                size={12}
                style={{
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 200ms ease'
                }}
              />
            </span>
          </button>

          {isOpen && (
            <div style={{ padding: '0 20px 16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {CONSENT_PARAGRAPHS.map((text, idx) => (
                <p
                  key={idx}
                  style={{
                    margin: 0,
                    fontSize: '14px',
                    lineHeight: 1.45,
                    color: '#71717A'
                  }}
                >
                  {text}
                </p>
              ))}
            </div>
          )}
        </div>

        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: '11px',
            lineHeight: 1.35,
            color: '#1D1D1F',
            cursor: 'pointer',
            userSelect: 'none'
          }}
        >
          <input
            type="checkbox"
            checked={consented}
            onChange={(e) => onToggle(e.target.checked)}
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
              backgroundColor: consented ? '#1D1D1F' : '#F9F8F6',
              border: consented ? '2px solid #1D1D1F' : '2px solid rgba(113, 113, 122, 0.35)',
              color: '#FFFFFF',
              transition: 'all 150ms ease'
            }}
          >
            {consented && <Check size={13} strokeWidth={3} />}
          </span>
          <span>
            By checking this box, you acknowledge that you have read, understood, and agree to the information above
          </span>
        </label>
      </div>

      <div style={{ marginTop: 'auto', paddingTop: '24px', paddingBottom: '20px' }}>
        <button
          type="button"
          disabled={!consented}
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
            cursor: consented ? 'pointer' : 'not-allowed',
            opacity: consented ? 1 : 0.5,
            transition: 'opacity 150ms ease'
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
