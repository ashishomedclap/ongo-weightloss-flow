import React from 'react';
import EdenCheckboxStep from './EdenCheckboxStep';

const GLP1_ALLERGY_OPTIONS = [
  { id: 'none', label: 'None of these apply' },
  { id: 'mounjaro', label: 'Mounjaro® (tirzepatide)' },
  { id: 'wegovy', label: 'Wegovy® (semaglutide)' },
  { id: 'zepbound', label: 'Zepbound® (tirzepatide)' },
  { id: 'saxenda', label: 'Saxenda® (liraglutide)' },
  { id: 'trulicity', label: 'Trulicity® (dulaglutide)' }
];

export default function EdenFrame16Glp1Allergies({ selectedValues = [], onChange, onNext }) {
  return (
    <EdenCheckboxStep
      title="Are you allergic to any of these medications?"
      options={GLP1_ALLERGY_OPTIONS}
      selectedValues={selectedValues}
      onChange={onChange}
      onNext={onNext}
    />
  );
}
