import React from 'react';
import EdenRadioStep from './EdenRadioStep';

const ACTIVITY_OPTIONS = [
  { id: 'not-active', label: "I'm not active" },
  { id: 'move-a-little', label: 'I move a little' },
  { id: 'fairly-active', label: "I'm fairly active" },
  { id: 'very-active', label: "I'm very active or train hard" }
];

export default function EdenFrame9ActivityLevel({ selectedOption, onSelect, onNext }) {
  return (
    <EdenRadioStep
      title="How active are you in a typical day?"
      options={ACTIVITY_OPTIONS}
      selectedOption={selectedOption}
      onSelect={onSelect}
      onNext={onNext}
    />
  );
}
