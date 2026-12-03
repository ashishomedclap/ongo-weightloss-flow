import React from 'react';
import EdenRadioStep from './EdenRadioStep';

const SURGICAL_OPTIONS = [
  { id: 'none', label: 'No, I’ve not had abdominal, pelvic or weight-loss surgeries' },
  { id: 'abdominal-pelvic', label: 'Yes, I’ve had abdominal, pelvic surgery, but not gastric bypass' },
  { id: 'gastric-over-6m', label: 'Yes, I’ve had gastric bypass surgery over 6 months ago' },
  { id: 'gastric-within-6m', label: 'Yes, I’ve had gastric bypass surgery within the past 6 months' }
];

export default function EdenFrame12SurgicalHistory({ selectedOption, onSelect, onNext }) {
  return (
    <EdenRadioStep
      title="Have you had abdominal, pelvic, or weight-loss surgery?"
      options={SURGICAL_OPTIONS}
      selectedOption={selectedOption}
      onSelect={onSelect}
      onNext={onNext}
      showNextButton
    />
  );
}
