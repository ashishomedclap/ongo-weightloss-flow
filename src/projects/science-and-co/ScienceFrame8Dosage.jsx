import React from 'react';

const DOSAGE_MODES = [
  {
    id: 'beginning',
    title: 'Start at the beginning',
    hint: "Recommended if you're new to GLP-1s. Your clinician steps the dose up over time."
  },
  {
    id: 'existing',
    title: "I'm already on a GLP-1",
    hint: "Match my current dose so I don't restart at the lowest strength."
  }
];

export default function ScienceFrame8Dosage({ selectedMode, onSelectMode, onNext }) {
  const isValid = Boolean(selectedMode);

  return (
    <div className="sco-step">
      <h1 className="sco-heading">Where would you like to start?</h1>
      <p className="sco-sub">Your price is the same either way: it never changes with dose.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '32px' }}>
        {DOSAGE_MODES.map((mode) => {
          const isSelected = selectedMode === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectMode(mode.id)}
              className={`sco-option sco-dosemode${isSelected ? ' sco-option--selected' : ''}`}
            >
              <span>
                <span className="sco-dosemode__title">{mode.title}</span>
                <span className="sco-dosemode__hint">{mode.hint}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: '40px' }}>
        <button
          type="button"
          className={`sco-btn${!isValid ? ' sco-btn--disabled' : ''}`}
          disabled={!isValid}
          onClick={onNext}
        >
          Continue <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </div>
  );
}
