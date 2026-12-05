import React, { useState, useEffect } from 'react';
import { ArrowLeft, Monitor, Smartphone } from 'lucide-react';
import './goodRx.css';
import { GOODRX_STEPS, OPTION_STEP_CONFIGS } from './goodRxData';
import GoodRxHeader from './GoodRxHeader';
import GoodRxOptionStep from './GoodRxOptionStep';
import {
  GoodRxIntroStep,
  GoodRxBmiStep,
  GoodRxEligibilityStep,
  GoodRxLoginStep,
  GoodRxProfileNameStep,
  GoodRxProfileZipSexStep,
  GoodRxConsentsStep,
  GoodRxRoadmapStep,
} from './GoodRxCustomSteps';
import {
  GoodRxTreatmentPrefStep,
  GoodRxPharmacyChainStep,
  GoodRxPharmacyStoreStep,
  GoodRxGreatChoiceStep,
  GoodRxIdUploadStep,
  GoodRxPhoneStep,
  GoodRxAddressStep,
  GoodRxConfirmAddressStep,
  GoodRxCheckoutStep,
} from './GoodRxCheckoutSteps';

export default function GoodRxFlow({ onBackToWelcome }) {
  const getInitialStep = () => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const f = params.get('frame');
      if (f && GOODRX_STEPS.some((s) => s.key === f)) {
        return f;
      }
    }
    return '1';
  };

  const [currentStep, setCurrentStep] = useState(getInitialStep);
  const [isMobileFrame, setIsMobileFrame] = useState(false);
  const [formData, setFormData] = useState({
    weightGoal: '',
    inspirations: [],
    heightFeet: '5',
    heightInches: '2',
    weightLbs: '400',
    email: '',
    firstName: 'John',
    lastName: 'Powell',
    dob: '',
    zip: '90210',
    sex: 'Male',
    consentHipaa: true,
    consentWheel: true,
    pastAttempts: [],
    contraindications: [],
    substanceUse: [],
    recentHospitalization: '',
    weightConditions: [],
    ethnicity: '',
    currentGlp1: '',
    additionalInfo: '',
    otherConditions: '',
    surgeries: '',
    medications: '',
    allergies: '',
    selectedTreatment: 'zepbound-kwikpen',
    selectedPharmacyChain: '193100',
    selectedStoreId: 'loc-4',
    idUploaded: false,
    selfieUploaded: false,
    phone: '(888) 765-2249',
    addressLine1: '434 STATE ST',
    addressLine2: 'Street Avenue',
    city: 'Reno',
    state: 'NV',
    addressChoice: 'recommended',
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('frame', currentStep);
      window.history.replaceState({}, '', url);
    }
  }, [currentStep]);

  const updateField = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const stepIdx = GOODRX_STEPS.findIndex((s) => s.key === currentStep);
  const stepMeta = GOODRX_STEPS[stepIdx] || GOODRX_STEPS[0];

  const handleNext = () => {
    if (stepIdx < GOODRX_STEPS.length - 1) {
      setCurrentStep(GOODRX_STEPS[stepIdx + 1].key);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (stepIdx > 0) {
      setCurrentStep(GOODRX_STEPS[stepIdx - 1].key);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderStepContent = () => {
    const optionConfig = OPTION_STEP_CONFIGS[currentStep];
    if (optionConfig) {
      return (
        <GoodRxOptionStep
          config={optionConfig}
          value={formData[optionConfig.field]}
          onChange={(val) => updateField(optionConfig.field, val)}
          onNext={handleNext}
          onBack={handlePrev}
          onGoToLogin={() => setCurrentStep('6')}
        />
      );
    }

    switch (currentStep) {
      case '1':
        return <GoodRxIntroStep onNext={handleNext} onGoToLogin={() => setCurrentStep('6')} />;
      case '4':
        return (
          <GoodRxBmiStep
            formData={formData}
            updateField={updateField}
            onNext={handleNext}
            onGoToLogin={() => setCurrentStep('6')}
          />
        );
      case '5':
        return <GoodRxEligibilityStep onNext={handleNext} />;
      case '6':
        return <GoodRxLoginStep formData={formData} updateField={updateField} onNext={handleNext} />;
      case '7':
        return <GoodRxProfileNameStep formData={formData} updateField={updateField} onNext={handleNext} />;
      case '8':
        return <GoodRxProfileZipSexStep formData={formData} updateField={updateField} onNext={handleNext} />;
      case '9':
        return <GoodRxConsentsStep formData={formData} updateField={updateField} onNext={handleNext} />;
      case '10':
        return <GoodRxRoadmapStep stage={1} onNext={handleNext} />;
      case '23':
        return <GoodRxTreatmentPrefStep formData={formData} updateField={updateField} onNext={handleNext} />;
      case '24':
        return (
          <GoodRxPharmacyChainStep
            formData={formData}
            updateField={updateField}
            onNext={handleNext}
            onBack={handlePrev}
          />
        );
      case '25':
        return (
          <GoodRxPharmacyStoreStep
            formData={formData}
            updateField={updateField}
            onNext={handleNext}
            onBack={handlePrev}
          />
        );
      case '26':
        return <GoodRxGreatChoiceStep onNext={handleNext} />;
      case '27':
        return <GoodRxRoadmapStep stage={2} onNext={handleNext} />;
      case '28':
        return (
          <GoodRxIdUploadStep
            mode="id"
            formData={formData}
            updateField={updateField}
            onNext={handleNext}
            onBack={handlePrev}
          />
        );
      case '29':
        return (
          <GoodRxIdUploadStep
            mode="selfie"
            formData={formData}
            updateField={updateField}
            onNext={handleNext}
            onBack={handlePrev}
          />
        );
      case '30':
        return <GoodRxRoadmapStep stage={3} onNext={handleNext} />;
      case '31':
        return (
          <GoodRxPhoneStep
            formData={formData}
            updateField={updateField}
            onNext={handleNext}
            onBack={handlePrev}
          />
        );
      case '32':
        return (
          <GoodRxAddressStep
            formData={formData}
            updateField={updateField}
            onNext={handleNext}
            onBack={handlePrev}
          />
        );
      case '33':
        return (
          <GoodRxConfirmAddressStep
            formData={formData}
            updateField={updateField}
            onNext={handleNext}
            onBack={handlePrev}
          />
        );
      case '34':
        return <GoodRxCheckoutStep formData={formData} onBack={handlePrev} />;
      default:
        return null;
    }
  };

  return (
    <div className={`grx-shell ${stepMeta.bg === 'white' ? 'bg-white' : ''}`}>
      <div className="grx-dev-bar">
        <div className="grx-dev-left">
          {onBackToWelcome && (
            <button type="button" className="grx-dev-btn" onClick={onBackToWelcome}>
              <ArrowLeft size={14} /> Hub
            </button>
          )}
          <span className="grx-dev-badge">GoodRx</span>
          <select
            className="grx-dev-select"
            value={currentStep}
            onChange={(e) => setCurrentStep(e.target.value)}
            aria-label="Jump to GoodRx step"
          >
            {GOODRX_STEPS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            className="grx-dev-btn"
            disabled={stepIdx === 0}
            onClick={handlePrev}
          >
            Prev
          </button>
          <span style={{ fontSize: 12, color: '#cfccc3', minWidth: 50, textAlign: 'center' }}>
            {stepIdx + 1} / {GOODRX_STEPS.length}
          </span>
          <button
            type="button"
            className="grx-dev-btn"
            disabled={stepIdx === GOODRX_STEPS.length - 1}
            onClick={handleNext}
          >
            Next
          </button>
          <button
            type="button"
            className={`grx-dev-btn ${!isMobileFrame ? 'active' : ''}`}
            onClick={() => setIsMobileFrame(false)}
            title="Desktop View"
          >
            <Monitor size={14} />
          </button>
          <button
            type="button"
            className={`grx-dev-btn ${isMobileFrame ? 'active' : ''}`}
            onClick={() => setIsMobileFrame(true)}
            title="Mobile View (390px)"
          >
            <Smartphone size={14} />
          </button>
        </div>
      </div>

      <div className={`grx-viewport-wrapper ${isMobileFrame ? 'mobile-frame' : ''}`}>
        <GoodRxHeader />
        <main className={`grx-main ${stepMeta.wide && !isMobileFrame ? 'wide' : ''}`}>
          {renderStepContent()}
        </main>
      </div>
    </div>
  );
}
