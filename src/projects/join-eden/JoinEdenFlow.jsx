import React, { useState, useEffect } from 'react';
import EdenHeader from './EdenHeader';
import EdenFrame1Goals from './EdenFrame1Goals';
import EdenFrame2Medication from './EdenFrame2Medication';
import EdenFrame3BMI from './EdenFrame3BMI';
import EdenFrame4BmiConsent from './EdenFrame4BmiConsent';
import EdenFrame5GoalWeight from './EdenFrame5GoalWeight';
import EdenFrame6Eligibility from './EdenFrame6Eligibility';
import EdenFrame7WeightHealth from './EdenFrame7WeightHealth';
import EdenFrame8LifestyleChanges from './EdenFrame8LifestyleChanges';
import EdenFrame9ActivityLevel from './EdenFrame9ActivityLevel';
import EdenFrame10Conditions from './EdenFrame10Conditions';
import EdenFrame11FurtherConditions from './EdenFrame11FurtherConditions';
import EdenFrame12SurgicalHistory from './EdenFrame12SurgicalHistory';
import EdenFrame13Medications from './EdenFrame13Medications';
import EdenFrame14CurrentMeds from './EdenFrame14CurrentMeds';
import EdenFrame15Allergies from './EdenFrame15Allergies';
import EdenFrame16Glp1Allergies from './EdenFrame16Glp1Allergies';
import EdenFrame17OtherConditions from './EdenFrame17OtherConditions';
import EdenFrame18DoctorQuestions from './EdenFrame18DoctorQuestions';
import EdenFrame19CreateAccount from './EdenFrame19CreateAccount';
import EdenFrame20LastPrescribedMed from './EdenFrame20LastPrescribedMed';
import EdenFrame21TreatmentGoals from './EdenFrame21TreatmentGoals';
import EdenFrame22SmsConsents from './EdenFrame22SmsConsents';
import EdenFrame23ResultsSummary from './EdenFrame23ResultsSummary';
import EdenFrame24CareReview from './EdenFrame24CareReview';
import EdenFrame25Checkout from './EdenFrame25Checkout';
import { ArrowLeft, Monitor, Smartphone } from 'lucide-react';

const EDEN_STEPS = [
  { key: '1', title: 'Step 1: GLP-1 Goal Option (Standard vs Microdose)' },
  { key: '2', title: 'Step 2: GLP-1 Medication in Past 2 Months' },
  { key: '3', title: 'Step 3: Height, Weight & BMI Gauge' },
  { key: '4', title: 'Step 4: BMI Consent (Off-Label Disclosure)' },
  { key: '5', title: 'Step 5: Goal Weight & Timeframe' },
  { key: '6', title: 'Step 6: Basic Eligibility (DOB & Sex)' },
  { key: '7', title: 'Step 7: Doctor Weight Health History' },
  { key: '8', title: 'Step 8: Current Lifestyle Changes' },
  { key: '9', title: 'Step 9: Typical Daily Activity Level' },
  { key: '10', title: 'Step 10: Diagnosed Medical Conditions' },
  { key: '11', title: 'Step 11: Further Health History' },
  { key: '12', title: 'Step 12: Surgical History' },
  { key: '13', title: 'Step 13: Disqualifying Medications' },
  { key: '14', title: 'Step 14: Other Medications or Supplements' },
  { key: '15', title: 'Step 15: Allergies' },
  { key: '16', title: 'Step 16: GLP-1 Medication Allergies' },
  { key: '17', title: 'Step 17: Other Medical Conditions' },
  { key: '18', title: 'Step 18: Questions for Provider' },
  { key: '19', title: 'Step 19: Create Account (Email / Google)' },
  { key: '20', title: 'Step 20: Last Prescribed Weight Loss Medication' },
  { key: '21', title: 'Step 21: Treatment Goals' },
  { key: '22', title: 'Step 22: SMS Consents & Phone' },
  { key: '23', title: 'Step 23: Results Summary & Transparent Pricing' },
  { key: '24', title: 'Step 24: Preparing Your Care Review' },
  { key: '25', title: 'Step 25: Plan Selection & Checkout' }
];

export default function JoinEdenFlow({ onBackToWelcome }) {
  const getInitialStep = () => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const f = params.get('frame');
      if (f && EDEN_STEPS.some((s) => s.key === f)) {
        return f;
      }
    }
    return '1';
  };

  const [currentStep, setCurrentStep] = useState(getInitialStep);
  const [isMobileFrame, setIsMobileFrame] = useState(false);
  const [formData, setFormData] = useState({
    glp1Option: '',
    recentGlp1: '',
    heightFeet: '',
    heightInches: '',
    weightLbs: '',
    bmiConsented: false,
    goalWeight: '',
    goalTimeframe: '',
    dob: '',
    sex: '',
    weightHealth: '',
    lifestyleChanges: '',
    activityLevel: '',
    conditions: [],
    furtherConditions: [],
    surgicalHistory: '',
    medications: [],
    otherMedications: '',
    allergies: '',
    glp1Allergies: [],
    otherConditions: '',
    doctorQuestions: '',
    email: '',
    lastPrescribedMed: '',
    doseReductionAgreed: false,
    treatmentGoals: [],
    smsOrderUpdates: true,
    smsMarketing: true,
    phone: ''
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('frame') !== currentStep) {
        params.set('frame', currentStep);
        const newUrl = `${window.location.pathname}?${params.toString()}`;
        window.history.replaceState({}, '', newUrl);
      }
    }
  }, [currentStep]);

  const handleBack = () => {
    const idx = EDEN_STEPS.findIndex((s) => s.key === currentStep);
    if (idx > 0) {
      setCurrentStep(EDEN_STEPS[idx - 1].key);
    } else if (onBackToWelcome) {
      onBackToWelcome();
    }
  };

  const stepIndex = EDEN_STEPS.findIndex((s) => s.key === currentStep);
  const progress = Math.max(4.16667, ((stepIndex + 1) / 24) * 100);

  return (
    <div style={{ minHeight: '100vh', background: '#F8F7F4' }}>
      {/* Study Hub Sub-bar */}
      <div
        style={{
          background: '#FFFFFF',
          borderBottom: '1px solid #E5E7EB',
          padding: '10px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {onBackToWelcome && (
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
                color: '#111827',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              <ArrowLeft size={14} />
              Hub
            </button>
          )}
          <div>
            <div style={{ fontSize: '14px', fontWeight: 800, color: '#111827' }}>
              Eden Health (Weight Loss v2)
            </div>
            <div style={{ fontSize: '12px', color: '#6B7280' }}>
              app.eden.health/intake/weightloss-v2
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <select
            value={currentStep}
            onChange={(e) => setCurrentStep(e.target.value)}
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
            {EDEN_STEPS.map((s) => (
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
                background: !isMobileFrame ? '#1D1D1F' : '#FFFFFF',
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
                background: isMobileFrame ? '#1D1D1F' : '#FFFFFF',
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
          style={{
            width: isMobileFrame ? '390px' : '100%',
            minHeight: isMobileFrame ? '780px' : 'calc(100vh - 110px)',
            background: '#F9F8F6',
            borderRadius: isMobileFrame ? '28px' : '0',
            border: isMobileFrame ? '8px solid #111827' : 'none',
            boxShadow: isMobileFrame ? '0 20px 50px rgba(0,0,0,0.12)' : 'none',
            display: 'flex',
            flexDirection: 'column',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            overflow: 'hidden'
          }}
        >
          <EdenHeader
            onBack={handleBack}
            progress={progress}
            showProfileIcon={Number(currentStep) >= 20}
          />
          {currentStep === '1' && (
            <EdenFrame1Goals
              selectedOption={formData.glp1Option}
              onSelect={(val) => setFormData((prev) => ({ ...prev, glp1Option: val }))}
              onNext={() => setCurrentStep('2')}
            />
          )}
          {currentStep === '2' && (
            <EdenFrame2Medication
              selectedOption={formData.recentGlp1}
              onSelect={(val) => setFormData((prev) => ({ ...prev, recentGlp1: val }))}
              onNext={() => setCurrentStep('3')}
            />
          )}
          {currentStep === '3' && (
            <EdenFrame3BMI
              heightFeet={formData.heightFeet}
              heightInches={formData.heightInches}
              weightLbs={formData.weightLbs}
              onChange={(field, val) => setFormData((prev) => ({ ...prev, [field]: val }))}
              onNext={() => setCurrentStep('4')}
            />
          )}
          {currentStep === '4' && (
            <EdenFrame4BmiConsent
              consented={formData.bmiConsented}
              onToggle={(val) => setFormData((prev) => ({ ...prev, bmiConsented: val }))}
              onNext={() => setCurrentStep('5')}
            />
          )}
          {currentStep === '5' && (
            <EdenFrame5GoalWeight
              goalWeight={formData.goalWeight}
              goalTimeframe={formData.goalTimeframe}
              onChangeWeight={(val) => setFormData((prev) => ({ ...prev, goalWeight: val }))}
              onSelectTimeframe={(val) => setFormData((prev) => ({ ...prev, goalTimeframe: val }))}
              onNext={() => setCurrentStep('6')}
            />
          )}
          {currentStep === '6' && (
            <EdenFrame6Eligibility
              dob={formData.dob}
              sex={formData.sex}
              onChangeDob={(val) => setFormData((prev) => ({ ...prev, dob: val }))}
              onSelectSex={(val) => setFormData((prev) => ({ ...prev, sex: val }))}
              onNext={() => setCurrentStep('7')}
            />
          )}
          {currentStep === '7' && (
            <EdenFrame7WeightHealth
              selectedOption={formData.weightHealth}
              onSelect={(val) => setFormData((prev) => ({ ...prev, weightHealth: val }))}
              onNext={() => setCurrentStep('8')}
            />
          )}
          {currentStep === '8' && (
            <EdenFrame8LifestyleChanges
              selectedOption={formData.lifestyleChanges}
              onSelect={(val) => setFormData((prev) => ({ ...prev, lifestyleChanges: val }))}
              onNext={() => setCurrentStep('9')}
            />
          )}
          {currentStep === '9' && (
            <EdenFrame9ActivityLevel
              selectedOption={formData.activityLevel}
              onSelect={(val) => setFormData((prev) => ({ ...prev, activityLevel: val }))}
              onNext={() => setCurrentStep('10')}
            />
          )}
          {currentStep === '10' && (
            <EdenFrame10Conditions
              selectedConditions={formData.conditions}
              onChange={(val) => setFormData((prev) => ({ ...prev, conditions: val }))}
              onNext={() => setCurrentStep('11')}
            />
          )}
          {currentStep === '11' && (
            <EdenFrame11FurtherConditions
              selectedValues={formData.furtherConditions}
              onChange={(val) => setFormData((prev) => ({ ...prev, furtherConditions: val }))}
              onNext={() => setCurrentStep('12')}
            />
          )}
          {currentStep === '12' && (
            <EdenFrame12SurgicalHistory
              selectedOption={formData.surgicalHistory}
              onSelect={(val) => setFormData((prev) => ({ ...prev, surgicalHistory: val }))}
              onNext={() => setCurrentStep('13')}
            />
          )}
          {currentStep === '13' && (
            <EdenFrame13Medications
              selectedValues={formData.medications}
              onChange={(val) => setFormData((prev) => ({ ...prev, medications: val }))}
              onNext={() => setCurrentStep('14')}
            />
          )}
          {currentStep === '14' && (
            <EdenFrame14CurrentMeds
              selectedOption={formData.otherMedications}
              onSelect={(val) => setFormData((prev) => ({ ...prev, otherMedications: val }))}
              onNext={() => setCurrentStep('15')}
            />
          )}
          {currentStep === '15' && (
            <EdenFrame15Allergies
              selectedOption={formData.allergies}
              onSelect={(val) => setFormData((prev) => ({ ...prev, allergies: val }))}
              onNext={() => setCurrentStep('16')}
            />
          )}
          {currentStep === '16' && (
            <EdenFrame16Glp1Allergies
              selectedValues={formData.glp1Allergies}
              onChange={(val) => setFormData((prev) => ({ ...prev, glp1Allergies: val }))}
              onNext={() => setCurrentStep('17')}
            />
          )}
          {currentStep === '17' && (
            <EdenFrame17OtherConditions
              selectedOption={formData.otherConditions}
              onSelect={(val) => setFormData((prev) => ({ ...prev, otherConditions: val }))}
              onNext={() => setCurrentStep('18')}
            />
          )}
          {currentStep === '18' && (
            <EdenFrame18DoctorQuestions
              selectedOption={formData.doctorQuestions}
              onSelect={(val) => setFormData((prev) => ({ ...prev, doctorQuestions: val }))}
              onNext={() => setCurrentStep('19')}
            />
          )}
          {currentStep === '19' && (
            <EdenFrame19CreateAccount
              email={formData.email}
              onChangeEmail={(val) => setFormData((prev) => ({ ...prev, email: val }))}
              onNext={() => setCurrentStep('20')}
            />
          )}
          {currentStep === '20' && (
            <EdenFrame20LastPrescribedMed
              selectedOption={formData.lastPrescribedMed}
              doseReductionAgreed={formData.doseReductionAgreed}
              onSelect={(val) => setFormData((prev) => ({ ...prev, lastPrescribedMed: val }))}
              onToggleAgreement={(val) => setFormData((prev) => ({ ...prev, doseReductionAgreed: val }))}
              onNext={() => setCurrentStep('21')}
            />
          )}
          {currentStep === '21' && (
            <EdenFrame21TreatmentGoals
              selectedValues={formData.treatmentGoals}
              onChange={(val) => setFormData((prev) => ({ ...prev, treatmentGoals: val }))}
              onNext={() => setCurrentStep('22')}
            />
          )}
          {currentStep === '22' && (
            <EdenFrame22SmsConsents
              smsOrderUpdates={formData.smsOrderUpdates}
              smsMarketing={formData.smsMarketing}
              phone={formData.phone}
              onToggleOrderUpdates={(val) => setFormData((prev) => ({ ...prev, smsOrderUpdates: val }))}
              onToggleMarketing={(val) => setFormData((prev) => ({ ...prev, smsMarketing: val }))}
              onChangePhone={(val) => setFormData((prev) => ({ ...prev, phone: val }))}
              onNext={() => setCurrentStep('23')}
            />
          )}
          {currentStep === '23' && (
            <EdenFrame23ResultsSummary
              weightLbs={formData.weightLbs}
              goalWeight={formData.goalWeight}
              goalTimeframe={formData.goalTimeframe}
              onNext={() => setCurrentStep('24')}
            />
          )}
          {currentStep === '24' && (
            <EdenFrame24CareReview onComplete={() => setCurrentStep('25')} />
          )}
          {currentStep === '25' && <EdenFrame25Checkout phone={formData.phone} />}
        </div>
      </div>
    </div>
  );
}
