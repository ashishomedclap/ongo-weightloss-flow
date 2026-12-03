import React from 'react';
import EdenRadioStep from './EdenRadioStep';

const ALLERGY_OPTIONS = [
  { id: 'no', label: 'No' },
  { id: 'yes', label: 'Yes' }
];

export default function EdenFrame15Allergies({ selectedOption, onSelect, onNext }) {
  return (
    <EdenRadioStep
      title="Do you have any allergies?"
      subtitle="This helps us check for reactions to foods, medications, supplements, or other substances"
      options={ALLERGY_OPTIONS}
      selectedOption={selectedOption}
      onSelect={onSelect}
      onNext={onNext}
      showNextButton
    />
  );
}
