import React from 'react';
import EdenCheckboxStep from './EdenCheckboxStep';

const HEALTH_HISTORY_OPTIONS = [
  { id: 'none', label: 'None of these apply' },
  { id: 'gallbladder-removal', label: 'Past removal of your gallbladder' },
  { id: 'asymptomatic-gallstones', label: 'Current gallstones without symptoms' },
  { id: 'gastroparesis', label: 'Gastroparesis' },
  { id: 'dyslipidemia', label: 'Dyslipidemia (high cholesterol or triglycerides)' },
  { id: 'pancreatitis', label: 'Pancreatic cancer or pancreatitis' },
  { id: 'type-1-diabetes', label: 'Type 1 diabetes' },
  { id: 'insulin-diabetes', label: 'Insulin-dependent diabetes' },
  { id: 'hypoglycemia', label: 'Hypoglycemia' },
  { id: 'thyroid-cancer-history', label: 'Personal or family history of thyroid cancer' },
  { id: 'men-2', label: 'Personal or family history of Multiple Endocrine Neoplasia (MEN-2) syndrome' },
  { id: 'eating-disorder', label: 'Anorexia or bulimia' },
  { id: 'symptomatic-gallstones', label: 'Current symptomatic gallstones' },
  { id: 'cad', label: 'Coronary artery disease (CAD)' },
  { id: 'fatty-liver', label: 'Fatty liver disease' },
  { id: 'cancer-history', label: 'Have a history of or active cancer diagnosis' }
];

export default function EdenFrame11FurtherConditions({ selectedValues = [], onChange, onNext }) {
  return (
    <EdenCheckboxStep
      title="Your health history"
      subtitle="This list is different from the last one. It covers past conditions, surgeries and family history, so please check it too."
      options={HEALTH_HISTORY_OPTIONS}
      selectedValues={selectedValues}
      onChange={onChange}
      onNext={onNext}
    />
  );
}
