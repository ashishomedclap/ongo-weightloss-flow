import React from 'react';
import { ArrowLeft, Check } from 'lucide-react';

export default function GoodRxOptionStep({
  config,
  value,
  onChange,
  onNext,
  onBack,
  onGoToLogin,
}) {
  const isCheckbox = config.mode === 'checkbox';
  const selectedList = Array.isArray(value) ? value : [];

  const handleToggleCheckbox = (opt) => {
    const noneLabel = config.noneOption;
    if (noneLabel && opt === noneLabel) {
      onChange(selectedList.includes(opt) ? [] : [opt]);
      return;
    }
    let next = selectedList.filter((item) => item !== noneLabel);
    if (next.includes(opt)) {
      next = next.filter((item) => item !== opt);
    } else {
      next = [...next, opt];
    }
    onChange(next);
  };

  const handleRadioSelect = (opt) => {
    onChange(opt);
    onNext();
  };

  return (
    <div>
      {config.showBack && (
        <button type="button" className="grx-back-link" onClick={onBack}>
          <ArrowLeft size={16} />
          Back
        </button>
      )}

      <h1 className="grx-h2" style={{ marginBottom: config.subtitle ? 8 : 20 }}>
        {config.heading}
      </h1>
      {config.subtitle && (
        <p className="grx-subtitle" style={{ marginBottom: 18 }}>
          {config.subtitle}
        </p>
      )}

      <div className="grx-options-list">
        {config.options.map((opt) => {
          const isSelected = isCheckbox ? selectedList.includes(opt) : value === opt;
          return (
            <button
              key={opt}
              type="button"
              className={`grx-option-card ${isSelected ? 'selected' : ''}`}
              onClick={() => (isCheckbox ? handleToggleCheckbox(opt) : handleRadioSelect(opt))}
            >
              {isCheckbox && (
                <span className={`grx-checkbox-box ${isSelected ? 'checked' : ''}`}>
                  {isSelected && <Check size={14} strokeWidth={3} />}
                </span>
              )}
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {isCheckbox && (
        <button
          type="button"
          className="grx-btn-primary"
          disabled={selectedList.length === 0}
          onClick={onNext}
        >
          Continue
        </button>
      )}

      {config.showLoginLink && (
        <p style={{ textAlign: 'center', fontSize: 14, marginTop: 22 }}>
          Already have an account?{' '}
          <button
            type="button"
            className="grx-link"
            style={{ background: 'none', border: 'none', padding: 0, font: 'inherit' }}
            onClick={onGoToLogin}
          >
            Log in
          </button>
        </p>
      )}
    </div>
  );
}
