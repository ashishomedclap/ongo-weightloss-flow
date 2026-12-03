import React, { useState, useEffect } from 'react';
import { ArrowLeft, Monitor, Smartphone } from 'lucide-react';
import './rxSaludable.css';
import RxSaludableHeader, { RxSaludableFooter } from './RxSaludableHeader';
import RxSaludableOptionStep from './RxSaludableOptionStep';
import RxSaludableFrame3BMI from './RxSaludableFrame3BMI';
import RxSaludableFrame4DOB from './RxSaludableFrame4DOB';
import RxSaludableFrame5Basics from './RxSaludableFrame5Basics';
import RxSaludableFrame6Email from './RxSaludableFrame6Email';
import RxSaludableFrame7Account from './RxSaludableFrame7Account';
import RxSaludableFrame8Interstitial from './RxSaludableFrame8Interstitial';
import RxSaludableFrame11Testimonials from './RxSaludableFrame11Testimonials';
import RxSaludableFrame14Offer from './RxSaludableFrame14Offer';
import RxSaludableFrame16Shipping from './RxSaludableFrame16Shipping';
import RxSaludableFrame17Checkout from './RxSaludableFrame17Checkout';

const RXS_STEPS = [
  { key: '1', title: 'Step 1: Weight Loss Goal' },
  { key: '2', title: 'Step 2: Recent GLP-1 Usage' },
  { key: '3', title: 'Step 3: BMI Calculator' },
  { key: '4', title: 'Step 4: Date of Birth' },
  { key: '5', title: 'Step 5: Basics (Phone & Zip)' },
  { key: '6', title: 'Step 6: Qualify Email' },
  { key: '7', title: 'Step 7: Create Account' },
  { key: '8', title: 'Step 8: 1 in 8 Adults Interstitial' },
  { key: '9', title: 'Step 9: Why Now?' },
  { key: '10', title: 'Step 10: Weight Gain Areas' },
  { key: '11', title: 'Step 11: Real Members Testimonials' },
  { key: '12', title: "Step 12: What's Holding You Back?" },
  { key: '13', title: 'Step 13: Most Excited About RxSaludable' },
  { key: '14', title: 'Step 14: Select Treatment (Offer)' },
  { key: '15', title: 'Step 15: Select Your Plan' },
  { key: '16', title: 'Step 16: Shipping Address' },
  { key: '17', title: 'Step 17: Checkout ($0 Due Today)' }
];

export default function RxSaludableFlow({ onBackToWelcome }) {
  const getInitialStep = () => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const f = params.get('frame');
      if (f && RXS_STEPS.some((s) => s.key === f)) {
        return f;
      }
    }
    return '1';
  };

  const [currentStep, setCurrentStep] = useState(getInitialStep);
  const [isMobileFrame, setIsMobileFrame] = useState(false);
  const [language, setLanguage] = useState('en');
  const [formData, setFormData] = useState({
    goal: '',
    recentGlp1: '',
    weightLbs: '200',
    heightFeet: '5',
    heightInches: '8',
    dobMonth: 'Oct',
    dobDay: '04',
    dobYear: '1990',
    phone: '(933) 837-3733',
    zipCode: '90201',
    email: 'JOHNPOWELL@GMAIL.COM',
    firstName: 'John',
    lastName: 'Powell',
    password: 'Password1!',
    agreedTerms: true,
    whyNow: '',
    weightAreas: '',
    holdingBack: '',
    mostExcited: '',
    selectedDrug: 'semaglutide',
    selectedPlan: '3-month',
    shipAddress1: '',
    shipAddress2: '',
    shipCity: '',
    shipState: '',
    shipZip: ''
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.set('project', 'rx-saludable');
      params.set('frame', currentStep);
      window.history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
    }
  }, [currentStep]);

  const currentIndex = RXS_STEPS.findIndex((s) => s.key === currentStep);
  const stepNumber = currentIndex >= 0 ? currentIndex + 1 : 1;

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentStep(RXS_STEPS[currentIndex - 1].key);
    } else if (onBackToWelcome) {
      onBackToWelcome();
    }
  };

  const updateField = (field, val) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  return (
    <div style={{ minHeight: '100vh', background: '#E5E7EB' }}>
      {/* Flow Control Sub-bar */}
      <div
        style={{
          background: '#FFFFFF',
          borderBottom: '1px solid #E5E7EB',
          padding: '8px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            type="button"
            onClick={onBackToWelcome}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '8px',
              border: '1px solid #E5E7EB',
              background: '#F9FAFB',
              color: '#374151',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            <ArrowLeft size={14} />
            <span>Back to Hub</span>
          </button>

          <span style={{ fontSize: '13px', fontWeight: 700, color: '#17974c' }}>
            RxSaludable &mdash; Bilingual GLP-1 Offer Flow (17 Steps)
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <select
            value={currentStep}
            onChange={(e) => setCurrentStep(e.target.value)}
            aria-label="Select RxSaludable step"
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              border: '1px solid #D1D5DB',
              fontSize: '13px',
              fontWeight: 600,
              color: '#111827',
              background: '#FFFFFF'
            }}
          >
            {RXS_STEPS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.title}
              </option>
            ))}
          </select>

          <div
            style={{
              display: 'inline-flex',
              borderRadius: '8px',
              border: '1px solid #D1D5DB',
              overflow: 'hidden'
            }}
          >
            <button
              type="button"
              onClick={() => setIsMobileFrame(false)}
              title="Desktop View"
              style={{
                padding: '6px 10px',
                border: 'none',
                background: !isMobileFrame ? '#17974c' : '#FFFFFF',
                color: !isMobileFrame ? '#FFFFFF' : '#4B5563',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <Monitor size={15} />
            </button>
            <button
              type="button"
              onClick={() => setIsMobileFrame(true)}
              title="Mobile View"
              style={{
                padding: '6px 10px',
                border: 'none',
                background: isMobileFrame ? '#17974c' : '#FFFFFF',
                color: isMobileFrame ? '#FFFFFF' : '#4B5563',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <Smartphone size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Flow Viewport */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          padding: isMobileFrame ? '24px 16px' : '0'
        }}
      >
        <div
          className="rxs-root"
          style={{
            width: isMobileFrame ? '390px' : '100%',
            minHeight: isMobileFrame ? '780px' : 'calc(100vh - 110px)',
            borderRadius: isMobileFrame ? '28px' : '0',
            border: isMobileFrame ? '8px solid #111827' : 'none',
            boxShadow: isMobileFrame ? '0 20px 50px rgba(0,0,0,0.12)' : 'none',
            overflow: 'hidden'
          }}
        >
          <RxSaludableHeader
            currentStepNumber={stepNumber}
            totalSteps={RXS_STEPS.length}
            onBack={handleBack}
            language={language}
            onToggleLanguage={() => setLanguage((prev) => (prev === 'en' ? 'es' : 'en'))}
          />

          <div style={{ flex: 1 }}>
            {currentStep === '1' && (
              <RxSaludableOptionStep
                heading="What's your weight loss goal?"
                options={[
                  'Losing 1-20 lbs',
                  'Losing 21-50 lbs',
                  'Losing 51+ lbs',
                  'Not sure, I just want to lose the weight'
                ]}
                selectedValue={formData.goal}
                onSelect={(val) => updateField('goal', val)}
                onNext={() => setCurrentStep('2')}
              />
            )}

            {currentStep === '2' && (
              <RxSaludableOptionStep
                eyebrow="FIRST, LET'S CONFIRM IF YOU ARE A NEW OR EXISTING GLP-1 USER!"
                heading="Are you currently, or have you in the past two months, taken any of the following medications?"
                subtitle='If you have not taken any of these medications within the past 2 months, you should choose "none of these"'
                options={[
                  'Semaglutide (Ozempic, Wegovy, Rybelsus)',
                  'Tirzepatide (Zepbound, Mounjaro)',
                  'None of these'
                ]}
                selectedValue={formData.recentGlp1}
                onSelect={(val) => updateField('recentGlp1', val)}
                onNext={() => setCurrentStep('3')}
              />
            )}

            {currentStep === '3' && (
              <RxSaludableFrame3BMI
                weightLbs={formData.weightLbs}
                heightFeet={formData.heightFeet}
                heightInches={formData.heightInches}
                onChangeWeight={(val) => updateField('weightLbs', val)}
                onChangeFeet={(val) => updateField('heightFeet', val)}
                onChangeInches={(val) => updateField('heightInches', val)}
                onNext={() => setCurrentStep('4')}
              />
            )}

            {currentStep === '4' && (
              <RxSaludableFrame4DOB
                dobMonth={formData.dobMonth}
                dobDay={formData.dobDay}
                dobYear={formData.dobYear}
                onChangeDob={updateField}
                onNext={() => setCurrentStep('5')}
              />
            )}

            {currentStep === '5' && (
              <RxSaludableFrame5Basics
                phone={formData.phone}
                zipCode={formData.zipCode}
                onChangePhone={(val) => updateField('phone', val)}
                onChangeZip={(val) => updateField('zipCode', val)}
                onNext={() => setCurrentStep('6')}
              />
            )}

            {currentStep === '6' && (
              <RxSaludableFrame6Email
                email={formData.email}
                onChangeEmail={(val) => updateField('email', val)}
                onNext={() => setCurrentStep('7')}
              />
            )}

            {currentStep === '7' && (
              <RxSaludableFrame7Account
                email={formData.email}
                firstName={formData.firstName}
                lastName={formData.lastName}
                password={formData.password}
                agreedTerms={formData.agreedTerms}
                onChangeField={updateField}
                onNext={() => setCurrentStep('8')}
              />
            )}

            {currentStep === '8' && (
              <RxSaludableFrame8Interstitial onNext={() => setCurrentStep('9')} />
            )}

            {currentStep === '9' && (
              <RxSaludableOptionStep
                heading="Why is now the right time?"
                options={[
                  "I'm ready to prioritize myself",
                  'My family encouraged me',
                  'My doctor flagged something',
                  'Something else'
                ]}
                selectedValue={formData.whyNow}
                onSelect={(val) => updateField('whyNow', val)}
                onNext={() => setCurrentStep('10')}
              />
            )}

            {currentStep === '10' && (
              <RxSaludableOptionStep
                heading="Do you typically notice weight gain in specific areas?"
                subtitle="Where your body stores fat can indicate how it impacts your health."
                options={['Around the waist', 'Hips and thighs', 'All over']}
                selectedValue={formData.weightAreas}
                onSelect={(val) => updateField('weightAreas', val)}
                onNext={() => setCurrentStep('11')}
              />
            )}

            {currentStep === '11' && (
              <RxSaludableFrame11Testimonials onNext={() => setCurrentStep('12')} />
            )}

            {currentStep === '12' && (
              <RxSaludableOptionStep
                heading="What's holding you back?"
                subtitle="We know it's not just about willpower. What feels like it's holding you back the most?"
                options={[
                  'Hitting a wall',
                  'Daily stress',
                  'Postpartum weight',
                  'Slow metabolism',
                  'Genetics',
                  'Hormone changes (like menopause)'
                ]}
                selectedValue={formData.holdingBack}
                onSelect={(val) => updateField('holdingBack', val)}
                onNext={() => setCurrentStep('13')}
              />
            )}

            {currentStep === '13' && (
              <RxSaludableOptionStep
                heading="What's got you most excited about RxSaludable?"
                options={[
                  'Access to medication',
                  'Bilingual licensed doctors',
                  'Easy messaging with my care team',
                  "Guidance that fits my family's food",
                  'Progress tracking',
                  'All of the above'
                ]}
                selectedValue={formData.mostExcited}
                onSelect={(val) => updateField('mostExcited', val)}
                onNext={() => setCurrentStep('14')}
              />
            )}

            {currentStep === '14' && (
              <RxSaludableFrame14Offer
                showPlans={false}
                selectedDrug=""
                onSelectDrug={(val) => {
                  updateField('selectedDrug', val);
                  setCurrentStep('15');
                }}
              />
            )}

            {currentStep === '15' && (
              <RxSaludableFrame14Offer
                showPlans
                selectedDrug={formData.selectedDrug}
                onSelectDrug={(val) => updateField('selectedDrug', val)}
                onSelectPlan={(planId) => {
                  updateField('selectedPlan', planId);
                  setCurrentStep('16');
                }}
              />
            )}

            {currentStep === '16' && (
              <RxSaludableFrame16Shipping
                address1={formData.shipAddress1}
                address2={formData.shipAddress2}
                city={formData.shipCity}
                stateCode={formData.shipState}
                zipCode={formData.shipZip}
                onChangeField={updateField}
                onNext={() => setCurrentStep('17')}
              />
            )}

            {currentStep === '17' && (
              <RxSaludableFrame17Checkout
                selectedDrug={formData.selectedDrug}
                selectedPlan={formData.selectedPlan}
              />
            )}
          </div>

          <RxSaludableFooter />
        </div>
      </div>
    </div>
  );
}
