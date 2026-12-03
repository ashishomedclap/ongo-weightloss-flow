import React from 'react';
import EdenCheckboxStep from './EdenCheckboxStep';

const MEDICATION_OPTIONS = [
  { id: 'none', label: 'None of these apply' },
  { id: 'glimepiride', label: 'Glimepiride (Amaryl)' },
  { id: 'glipizide', label: 'Glipizide (Glucotrol, Glucotrol XL)' },
  { id: 'glyburide', label: 'Glyburide (Micronase, Glynase, Diabeta)' },
  { id: 'gliclazide', label: 'Gliclazide (Diamicron)' },
  { id: 'sitagliptin', label: 'Sitagliptin (Januvia)' },
  { id: 'saxagliptin', label: 'Saxagliptin (Onglyza)' }
];

export default function EdenFrame13Medications({ selectedValues = [], onChange, onNext }) {
  return (
    <EdenCheckboxStep
      title="Are you currently taking any of the following medications?"
      subtitle="Please select all that apply. These are medications for type 2 diabetes. If you are not sure, check the label on your prescription."
      options={MEDICATION_OPTIONS}
      selectedValues={selectedValues}
      onChange={onChange}
      onNext={onNext}
    />
  );
}
