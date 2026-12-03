import React from 'react';
import vialTirzepatide from '../../assets/science-and-co/plan-b/vial-tirzepatide.png';
import vialSemaglutide from '../../assets/science-and-co/plan-b/vial-semaglutide.png';
import checkSvg from '../../assets/science-and-co/plan-b/check.svg';
import tickSvg from '../../assets/science-and-co/plan-b/tick.svg';
import klarnaSvg from '../../assets/science-and-co/plan-b/klarna.svg';
import affirmBoxSvg from '../../assets/science-and-co/plan-b/affirm-box.svg';
import affirmSvg from '../../assets/science-and-co/plan-b/affirm.svg';
import medicineBottleSvg from '../../assets/science-and-co/plan-b/medicine-bottle.svg';
import packageSvg from '../../assets/science-and-co/plan-b/package.svg';
import packageMovingSvg from '../../assets/science-and-co/plan-b/package-moving.svg';
import dollarSvg from '../../assets/science-and-co/plan-b/dollar.svg';
import lifestyleJpg from '../../assets/science-and-co/plan-b/lifestyle.jpg';
import shirtSvg from '../../assets/science-and-co/plan-b/shirt.svg';
import utensilsSvg from '../../assets/science-and-co/plan-b/utensils.svg';
import energySvg from '../../assets/science-and-co/plan-b/energy.svg';

const DRUGS = [
  {
    id: 'tirzepatide',
    name: 'Tirzepatide',
    blurb: 'GLP-1 + GIP. Fast, dual-action results.',
    tag: 'Most effective',
    img: vialTirzepatide
  },
  {
    id: 'semaglutide',
    name: 'Semaglutide',
    blurb: 'GLP-1. Gradual, steady results.',
    tag: 'Most affordable',
    img: vialSemaglutide
  }
];

const PLANS_BY_DRUG = {
  tirzepatide: [
    {
      id: '3-month',
      name: '3-month plan',
      billing: '$345 billed today for 3 months',
      was: '$199',
      amt: '$115',
      save: 'Save $252',
      popular: true,
      installments: true,
      benefits: ['Free overnight shipping', 'No hidden fees', 'Cancel anytime'],
      total: 345
    },
    {
      id: 'monthly',
      name: 'Monthly plan',
      billing: '$129 billed today, then monthly',
      was: '$199',
      amt: '$129',
      save: 'Save $70',
      popular: false,
      installments: false,
      benefits: ['Free overnight shipping', 'No hidden fees', 'Cancel anytime'],
      total: 129
    },
    {
      id: '6-month',
      name: '6-month plan',
      billing: '$654 billed today for 6 months',
      was: '$199',
      amt: '$109',
      save: 'Save $540',
      popular: false,
      installments: true,
      benefits: ['Free overnight shipping', 'No hidden fees', 'Cancel anytime'],
      total: 654
    }
  ],
  semaglutide: [
    {
      id: '3-month',
      name: '3-month plan',
      billing: '$267 billed today for 3 months',
      was: '$149',
      amt: '$89',
      save: 'Save $180',
      popular: true,
      installments: true,
      benefits: ['Free overnight shipping', 'No hidden fees', 'Cancel anytime'],
      total: 267
    },
    {
      id: 'monthly',
      name: 'Monthly plan',
      billing: '$99 billed today, then monthly',
      was: '$149',
      amt: '$99',
      save: 'Save $50',
      popular: false,
      installments: false,
      benefits: ['Free overnight shipping', 'No hidden fees', 'Cancel anytime'],
      total: 99
    },
    {
      id: '6-month',
      name: '6-month plan',
      billing: '$474 billed today for 6 months',
      was: '$149',
      amt: '$79',
      save: 'Save $420',
      popular: false,
      installments: true,
      benefits: ['Free overnight shipping', 'No hidden fees', 'Cancel anytime'],
      total: 474
    }
  ]
};

export default function ScienceFrame9ChoosePlan({
  selectedDrug = 'tirzepatide',
  selectedPlan = '3-month',
  onSelectDrug,
  onSelectPlan,
  onNext
}) {
  const plans = PLANS_BY_DRUG[selectedDrug] || PLANS_BY_DRUG.tirzepatide;

  return (
    <div className="scb">
      {/* Stats Row */}
      <div className="scb-stats">
        <div className="scb-stat">
          <div className="scb-stat__num">20,000+</div>
          <div className="scb-stat__label">Active patients</div>
        </div>
        <div className="scb-stat">
          <div className="scb-stat__num">100,000+</div>
          <div className="scb-stat__label">Prescriptions written</div>
        </div>
      </div>

      <h1 className="scb-title">Choose your plan.</h1>
      <p className="scb-sub">Same price for every dose.</p>

      {/* Section 1: Select your treatment */}
      <div className="scb-section">
        <span className="scb-section__num">1</span>
        <span className="scb-section__label">Select your treatment</span>
      </div>

      <div className="scb-drugs">
        {DRUGS.map((drug) => {
          const isSelected = selectedDrug === drug.id;
          return (
            <button
              key={drug.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectDrug(drug.id)}
              className={`scb-drug${isSelected ? ' scb-drug--on' : ''}`}
            >
              <span className="scb-drug__img">
                <img src={drug.img} alt="" />
              </span>
              <span className="scb-drug__body">
                <span className="scb-drug__name">{drug.name}</span>
                <span className="scb-drug__blurb">{drug.blurb}</span>
                <span className="scb-tag">{drug.tag}</span>
              </span>
              {isSelected ? (
                <span className="scb-check" aria-hidden="true">
                  <img src={checkSvg} alt="" width="12" height="12" />
                </span>
              ) : (
                <span className="scb-radio" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {/* Section 2: Select your plan */}
      <div className="scb-section">
        <span className="scb-section__num">2</span>
        <span className="scb-section__label">Select your plan</span>
      </div>

      <div className="scb-plans">
        {plans.map((plan) => {
          const isSelected = selectedPlan === plan.id;
          return (
            <div key={plan.id} className={plan.popular ? 'scb-planwrap' : ''}>
              {plan.popular && <span className="scb-popular">MOST POPULAR</span>}
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectPlan(plan.id)}
                className={`scb-plan${isSelected ? ' scb-plan--on' : ''}`}
              >
                <span className="scb-plan__mark">
                  {isSelected ? (
                    <span className="scb-check scb-check--navy" aria-hidden="true">
                      <img src={checkSvg} alt="" width="12" height="12" />
                    </span>
                  ) : (
                    <span className="scb-radio" aria-hidden="true" />
                  )}
                </span>

                <span className="scb-plan__body">
                  <span className="scb-plan__top">
                    <span>
                      <span className="scb-plan__name">{plan.name}</span>
                      <span className="scb-plan__billing" style={{ display: 'block' }}>
                        {plan.billing}
                      </span>
                    </span>
                    <span className="scb-plan__price">
                      <span className="scb-plan__line">
                        <span className="scb-plan__was">{plan.was}</span>
                        <span className="scb-plan__amt">
                          {plan.amt}
                          <span className="scb-plan__unit">/mo</span>
                        </span>
                      </span>
                      <span className="scb-save">{plan.save}</span>
                    </span>
                  </span>

                  {plan.installments && (
                    <div className="scb-inst">
                      <span className="scb-inst__logos">
                        <span className="scb-inst__badge">
                          <img src={klarnaSvg} alt="Klarna" width="30" height="21" />
                        </span>
                        <span className="scb-inst__badge">
                          <img src={affirmBoxSvg} alt="" width="30" height="21" />
                          <img className="scb-inst__affirm" src={affirmSvg} alt="Affirm" width="22" height="9" />
                        </span>
                      </span>
                      <span>0% installments available</span>
                    </div>
                  )}

                  {isSelected && (
                    <span className="scb-benefits">
                      {plan.benefits.map((b) => (
                        <span key={b} className="scb-benefit">
                          <img src={tickSvg} alt="" width="12" height="12" />
                          {b}
                        </span>
                      ))}
                    </span>
                  )}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {/* All plans include + Lifestyle card */}
      <div className="scb-includes">
        <div className="scb-includes__title">All plans include</div>
        <div className="scb-includes__list">
          <div className="scb-include">
            <span className="scb-include__icon">
              <img src={medicineBottleSvg} alt="" width="16" height="16" />
            </span>
            <span>
              U.S. Licensed Pharmacies. <em>All 50 states.</em>
            </span>
          </div>
          <div className="scb-include">
            <span className="scb-include__icon">
              <img src={packageSvg} alt="" width="16" height="16" />
            </span>
            <span>Free provider consultation &amp; injection kit.</span>
          </div>
          <div className="scb-include">
            <span className="scb-include__icon">
              <img src={packageMovingSvg} alt="" width="16" height="16" />
            </span>
            <span>Free shipping. Arrives in 2 days.</span>
          </div>
          <div className="scb-include">
            <span className="scb-include__icon">
              <img src={dollarSvg} alt="" width="16" height="16" />
            </span>
            <span>
              Same price, every dose. <em>For life.</em>
            </span>
          </div>
        </div>

        <div className="scb-life">
          <img className="scb-life__img" src={lifestyleJpg} alt="" />
          <div className="scb-life__copy">
            <p className="scb-life__head">
              Weight loss,
              <br />
              <span>backed by science</span>
            </p>
            <div className="scb-life__chips">
              <span className="scb-chip">
                <span className="scb-chip__icon">
                  <img src={shirtSvg} alt="" width="11" height="11" />
                </span>
                Drop a <b>clothing size</b>
              </span>
              <span className="scb-chip">
                <span className="scb-chip__icon">
                  <img src={utensilsSvg} alt="" width="11" height="11" />
                </span>
                Reduce your <b>cravings</b>
              </span>
              <span className="scb-chip">
                <span className="scb-chip__icon">
                  <img src={energySvg} alt="" width="11" height="11" />
                </span>
                Get back your <b>energy</b>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Continue CTA */}
      <div className="scb-cta">
        <button type="button" onClick={onNext}>
          Continue
        </button>
      </div>
    </div>
  );
}
