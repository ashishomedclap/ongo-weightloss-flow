import React, { useState } from 'react';
import { Check } from 'lucide-react';

const CONDITION_GROUPS = [
  {
    id: 'thyroid',
    title: 'Thyroid & hormone conditions',
    items: [
      'Medullary thyroid cancer (personal or family history)',
      'Multiple Endocrine Neoplasia syndrome type 2 (MEN 2)',
      'Hypothyroidism or hyperthyroidism'
    ]
  },
  {
    id: 'digestive',
    title: 'Digestive & gallbladder conditions',
    items: [
      'Pancreatitis',
      'Gallbladder disease or gallstones',
      'Gastroparesis or severe GI motility disorder'
    ]
  },
  {
    id: 'metabolic',
    title: 'Blood sugar & metabolic conditions',
    items: [
      'Type 1 diabetes',
      'Type 2 diabetes',
      'Diabetic retinopathy'
    ]
  },
  {
    id: 'liver_kidney',
    title: 'Liver & kidney conditions',
    items: [
      'Chronic kidney disease',
      'Severe liver impairment or cirrhosis'
    ]
  }
];

const STANDALONE_CONDITION = 'Anorexia or bulimia';

export default function ScienceFrame4Conditions({
  selectedConditions = [],
  onChangeConditions,
  onNext
}) {
  const [openGroups, setOpenGroups] = useState({});

  const toggleGroup = (id) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleCondition = (item) => {
    if (selectedConditions.includes(item)) {
      onChangeConditions(selectedConditions.filter((c) => c !== item));
    } else {
      onChangeConditions([...selectedConditions, item]);
    }
  };

  const hasSelections = selectedConditions.length > 0;

  return (
    <div className="sco-step">
      <h1 className="sco-heading">Do any of these apply to you?</h1>
      <p className="sco-sub">Select anything that applies. This is used for medication safety.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '32px' }}>
        {CONDITION_GROUPS.map((group) => {
          const isOpen = !!openGroups[group.id];
          const groupCount = group.items.filter((i) => selectedConditions.includes(i)).length;

          return (
            <div key={group.id} className={`sco-accordion${isOpen ? ' sco-accordion--open' : ''}`}>
              <button
                type="button"
                className="sco-accordion__head"
                aria-expanded={isOpen}
                onClick={() => toggleGroup(group.id)}
              >
                <span>
                  {group.title}
                  {groupCount > 0 && <span className="sco-accordion__count">{groupCount}</span>}
                </span>
                <svg
                  className={`sco-accordion__chevron${isOpen ? ' sco-accordion__chevron--up' : ''}`}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {isOpen && (
                <div className="sco-accordion__body">
                  {group.items.map((item) => {
                    const checked = selectedConditions.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleCondition(item)}
                        aria-pressed={checked}
                        className={`sco-option sco-option--icon${checked ? ' sco-option--selected' : ''}`}
                      >
                        <span>{item}</span>
                        <span
                          className={`sco-checkbox${checked ? ' sco-checkbox--checked' : ''}`}
                          aria-hidden="true"
                        >
                          {checked && <Check size={12} strokeWidth={3} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        <button
          type="button"
          onClick={() => toggleCondition(STANDALONE_CONDITION)}
          aria-pressed={selectedConditions.includes(STANDALONE_CONDITION)}
          className={`sco-option sco-option--icon${
            selectedConditions.includes(STANDALONE_CONDITION) ? ' sco-option--selected' : ''
          }`}
        >
          <span>{STANDALONE_CONDITION}</span>
          <span
            className={`sco-checkbox${
              selectedConditions.includes(STANDALONE_CONDITION) ? ' sco-checkbox--checked' : ''
            }`}
            aria-hidden="true"
          >
            {selectedConditions.includes(STANDALONE_CONDITION) && <Check size={12} strokeWidth={3} />}
          </span>
        </button>
      </div>

      <div style={{ marginTop: '40px' }}>
        <button type="button" className="sco-btn" onClick={onNext}>
          {hasSelections ? 'Continue' : 'None of these apply to me'} <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </div>
  );
}
