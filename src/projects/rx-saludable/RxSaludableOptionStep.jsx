import React from 'react';

export default function RxSaludableOptionStep({
  eyebrow,
  heading,
  subtitle,
  options,
  selectedValue,
  onSelect,
  onNext
}) {
  const handleSelect = (opt) => {
    onSelect(opt);
    if (onNext) {
      onNext();
    }
  };

  return (
    <div className="rxs-container">
      {eyebrow && <p className="rxs-eyebrow">{eyebrow}</p>}
      <h1 className="rxs-heading">{heading}</h1>
      {subtitle && <p className="rxs-sub">{subtitle}</p>}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '24px' }}>
        {options.map((opt) => {
          const isSelected = selectedValue === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleSelect(opt)}
              className={`rxs-option${isSelected ? ' rxs-option--selected' : ''}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
