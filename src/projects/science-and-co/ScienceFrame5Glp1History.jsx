import React from 'react';

const GLP1_OPTIONS = [
  'Semaglutide (Ozempic, Wegovy, Rybelsus)',
  'Tirzepatide (Zepbound, Mounjaro)',
  'Liraglutide (Saxenda, Victoza)'
];

export default function ScienceFrame5Glp1History({ selectedOption, onSelect, onNext }) {
  const handleChoose = (val) => {
    onSelect(val);
    if (onNext) {
      onNext();
    }
  };

  return (
    <div className="sco-step">
      <h1 className="sco-heading">Have you taken a GLP-1 medication before?</h1>
      <p className="sco-sub">This helps your clinician set the right starting dose.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '32px' }}>
        {GLP1_OPTIONS.map((option) => {
          const isSelected = selectedOption === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => handleChoose(option)}
              className={`sco-option${isSelected ? ' sco-option--selected' : ''}`}
            >
              {option}
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: '40px' }}>
        <button
          type="button"
          className="sco-btn"
          onClick={() => handleChoose("No, I haven't taken a GLP-1 before")}
        >
          No, I haven&apos;t taken a GLP-1 before <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </div>
  );
}
