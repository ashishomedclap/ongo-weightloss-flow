import React from 'react';
import EdenRadioStep from './EdenRadioStep';

const OTHER_MEDS_OPTIONS = [
  { id: 'no', label: 'No' },
  { id: 'yes', label: 'Yes' }
];

export default function EdenFrame14CurrentMeds({ selectedOption, onSelect, onNext }) {
  return (
    <EdenRadioStep
      title="Are you currently taking any other medications or supplements?"
      subtitle="This helps us check for potential interactions"
      options={OTHER_MEDS_OPTIONS}
      selectedOption={selectedOption}
      onSelect={onSelect}
      onNext={onNext}
      showNextButton
    />
  );
}
