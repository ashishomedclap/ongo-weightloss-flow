import React from 'react';

const GOAL_OPTIONS = [
  'Lose 1-15 lbs',
  'Lose 16-50 lbs',
  'Lose 51+ lbs',
  'Not sure, I just need to lose weight'
];

export default function ScienceFrame1Goal({ selectedOption, onSelect, onNext }) {
  const handleSelect = (option) => {
    onSelect(option);
    if (onNext) {
      onNext();
    }
  };

  return (
    <div className="sco-step">
      <h1 className="sco-heading">What&apos;s your weight loss goal?</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '32px' }}>
        {GOAL_OPTIONS.map((option) => {
          const isSelected = selectedOption === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => handleSelect(option)}
              className={`sco-option${isSelected ? ' sco-option--selected' : ''}`}
            >
              {option}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '32px' }}>
        <span className="sco-pill">Takes ~3 minutes</span>
      </div>
    </div>
  );
}
