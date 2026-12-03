import React from 'react';
import EdenRadioStep from './EdenRadioStep';

const OTHER_CONDITIONS_OPTIONS = [
  { id: 'no', label: 'No' },
  { id: 'yes', label: 'Yes' }
];

export default function EdenFrame17OtherConditions({ selectedOption, onSelect, onNext }) {
  return (
    <EdenRadioStep
      title="Any other medical conditions your provider should know about?"
      subtitle="Include any conditions you manage with medication or ongoing care"
      options={OTHER_CONDITIONS_OPTIONS}
      selectedOption={selectedOption}
      onSelect={onSelect}
      onNext={onNext}
      showNextButton
    />
  );
}
