import React from 'react';
import EdenCheckboxStep from './EdenCheckboxStep';

const TREATMENT_GOAL_OPTIONS = [
  {
    id: 'dosing-control',
    label: 'Dosing control',
    description: 'Gives you more say in your dosage.'
  },
  {
    id: 'nutrition-support',
    label: 'Nutrition support',
    description: 'Help managing possible nutrient gaps.'
  },
  {
    id: 'fatigue-energy',
    label: 'Fatigue and low energy',
    description: 'Helps you maintain energy during treatment.'
  },
  {
    id: 'muscle-loss',
    label: 'Muscle loss',
    description: 'Helps you preserve muscle while losing weight.'
  },
  {
    id: 'nausea',
    label: 'Nausea',
    description: 'Support for managing nausea during treatment.'
  },
  {
    id: 'stalled',
    label: 'Weight loss has stalled',
    description: 'For when progress has slowed or stopped.'
  },
  {
    id: 'healthy-aging',
    label: 'Healthy aging',
    description: 'Supports longevity and inflammation-related goals.'
  }
];

export default function EdenFrame21TreatmentGoals({ selectedValues = [], onChange, onNext }) {
  return (
    <EdenCheckboxStep
      title="Everyone's treatment goals are different. Which of these matter to you?"
      subtitle="Please select all that apply"
      options={TREATMENT_GOAL_OPTIONS}
      selectedValues={selectedValues}
      onChange={onChange}
      onNext={onNext}
    />
  );
}
