import React from 'react';
import EdenRadioStep from './EdenRadioStep';

const DOCTOR_QUESTIONS_OPTIONS = [
  { id: 'no', label: 'No' },
  { id: 'yes', label: 'Yes' }
];

export default function EdenFrame18DoctorQuestions({ selectedOption, onSelect, onNext }) {
  return (
    <EdenRadioStep
      title="Do you have any questions or additional information for your provider?"
      subtitle="Share anything else you want your provider to review before completing your care plan"
      options={DOCTOR_QUESTIONS_OPTIONS}
      selectedOption={selectedOption}
      onSelect={onSelect}
      onNext={onNext}
      showNextButton
    />
  );
}
