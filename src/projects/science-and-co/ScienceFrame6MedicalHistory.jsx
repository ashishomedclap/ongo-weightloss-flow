import React from 'react';

export default function ScienceFrame6MedicalHistory({
  takingOtherMeds,
  otherMedsDetails,
  hasAllergies,
  allergiesDetails,
  onSelectOtherMeds,
  onChangeOtherMedsDetails,
  onSelectAllergies,
  onChangeAllergiesDetails,
  onNext
}) {
  const medsValid =
    takingOtherMeds === 'No' ||
    (takingOtherMeds === 'Yes' && otherMedsDetails.trim().length > 0);
  const allergiesValid =
    hasAllergies === 'No known allergies' ||
    (hasAllergies === 'Yes' && allergiesDetails.trim().length > 0);
  const canContinue = medsValid && allergiesValid;

  return (
    <div className="sco-step">
      <h1 className="sco-heading">A few details for your clinician</h1>
      <p className="sco-sub">
        These go straight to the clinician reviewing your treatment, so they can check your plan is safe for you.
      </p>

      {/* Question 1 */}
      <div style={{ marginTop: '32px' }}>
        <p className="sco-dose-label">Are you currently taking any other medications or supplements?</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
          {['No', 'Yes'].map((option) => {
            const isSelected = takingOtherMeds === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectOtherMeds(option)}
                className={`sco-option${isSelected ? ' sco-option--selected' : ''}`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {takingOtherMeds === 'Yes' && (
          <div style={{ marginTop: '12px' }}>
            <label className="sco-field" htmlFor="sco-other-meds">
              <span className="sco-field__label">List medications or supplements</span>
              <textarea
                id="sco-other-meds"
                rows={3}
                className="sco-field__input"
                placeholder="e.g. Lisinopril 10mg, Vitamin D..."
                value={otherMedsDetails}
                onChange={(e) => onChangeOtherMedsDetails(e.target.value)}
                style={{ resize: 'vertical' }}
              />
            </label>
          </div>
        )}
      </div>

      {/* Question 2 */}
      <div style={{ marginTop: '32px' }}>
        <p className="sco-dose-label">Do you have any allergies?</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
          {['No known allergies', 'Yes'].map((option) => {
            const isSelected = hasAllergies === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectAllergies(option)}
                className={`sco-option${isSelected ? ' sco-option--selected' : ''}`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {hasAllergies === 'Yes' && (
          <div style={{ marginTop: '12px' }}>
            <label className="sco-field" htmlFor="sco-allergies">
              <span className="sco-field__label">List your allergies</span>
              <textarea
                id="sco-allergies"
                rows={3}
                className="sco-field__input"
                placeholder="e.g. Penicillin, sulfa drugs..."
                value={allergiesDetails}
                onChange={(e) => onChangeAllergiesDetails(e.target.value)}
                style={{ resize: 'vertical' }}
              />
            </label>
          </div>
        )}
      </div>

      {/* Continue CTA */}
      <div style={{ marginTop: '40px' }}>
        <button
          type="button"
          className={`sco-btn${!canContinue ? ' sco-btn--disabled' : ''}`}
          disabled={!canContinue}
          onClick={onNext}
        >
          Continue <span aria-hidden="true">&rarr;</span>
        </button>
        {!canContinue && (
          <p className="sco-field__hint" style={{ marginTop: '12px' }}>
            Please answer both questions: if you choose yes, list them in the box.
          </p>
        )}
      </div>
    </div>
  );
}
