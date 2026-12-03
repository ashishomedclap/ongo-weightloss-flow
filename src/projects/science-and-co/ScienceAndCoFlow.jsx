import React, { useState, useEffect } from 'react';
import { ArrowLeft, Monitor, Smartphone } from 'lucide-react';
import './science.css';
import ScienceHeader from './ScienceHeader';
import ScienceFrame1Goal from './ScienceFrame1Goal';
import ScienceFrame2BMI from './ScienceFrame2BMI';
import ScienceFrame3Details from './ScienceFrame3Details';
import ScienceFrame4Conditions from './ScienceFrame4Conditions';
import ScienceFrame5Glp1History from './ScienceFrame5Glp1History';
import ScienceFrame6MedicalHistory from './ScienceFrame6MedicalHistory';
import ScienceFrame7Contact from './ScienceFrame7Contact';
import ScienceFrame8Dosage from './ScienceFrame8Dosage';
import ScienceFrame9ChoosePlan from './ScienceFrame9ChoosePlan';
import ScienceFrame10Shipping from './ScienceFrame10Shipping';
import ScienceFrame11Checkout from './ScienceFrame11Checkout';

const SCIENCE_STEPS = [
  { key: '1', title: 'Step 1: Weight Loss Goal' },
  { key: '2', title: 'Step 2: BMI Calculator' },
  { key: '3', title: 'Step 3: DOB & Sex Assigned at Birth' },
  { key: '4', title: 'Step 4: Medical Conditions' },
  { key: '5', title: 'Step 5: GLP-1 Medication History' },
  { key: '6', title: 'Step 6: Medications & Allergies' },
  { key: '7', title: 'Step 7: Contact & State' },
  { key: '8', title: 'Step 8: Dosage Preference' },
  { key: '9', title: 'Step 9: Choose Treatment & Plan' },
  { key: '10', title: 'Step 10: Shipping Address' },
  { key: '11', title: 'Step 11: Checkout' }
];

const TOTAL_FLOW_STEPS = 11;

export default function ScienceAndCoFlow({ onBackToWelcome }) {
  const getInitialStep = () => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const f = params.get('frame');
      if (f && SCIENCE_STEPS.some((s) => s.key === f)) {
        return f;
      }
    }
    return '1';
  };

  const [currentStep, setCurrentStep] = useState(getInitialStep);
  const [isMobileFrame, setIsMobileFrame] = useState(false);
  const [formData, setFormData] = useState({
    goal: '',
    weightLbs: '300',
    heightFeet: '5',
    heightInches: '5',
    dob: '10/10/1990',
    sex: 'Male',
    conditions: [],
    glp1History: '',
    takingOtherMeds: 'No',
    otherMedsDetails: '',
    hasAllergies: '',
    allergiesDetails: '',
    firstName: 'john',
    lastName: 'powell',
    email: 'johnpowell@gmail.com',
    phone: '(876) 545-7922',
    stateCode: 'CO',
    contactConsent: true,
    dosageMode: '',
    selectedDrug: 'tirzepatide',
    selectedPlan: '3-month',
    shipAddress1: 'Saint Charles Square',
    shipAddress2: 'Ample Street',
    shipCity: 'Sterling',
    shipState: 'VA',
    shipPostalCode: '20164'
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.set('project', 'science-and-co');
      params.set('frame', currentStep);
      window.history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
    }
  }, [currentStep]);

  const currentIndex = SCIENCE_STEPS.findIndex((s) => s.key === currentStep);
  const stepNumber = currentIndex >= 0 ? currentIndex + 1 : 1;

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentStep(SCIENCE_STEPS[currentIndex - 1].key);
    } else if (onBackToWelcome) {
      onBackToWelcome();
    }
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

          <span style={{ fontSize: '13px', fontWeight: 700, color: '#0362fe' }}>
            Science &amp; Co — GLP-1 Dosage Flow
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <select
            value={currentStep}
            onChange={(e) => setCurrentStep(e.target.value)}
            aria-label="Select Science & Co step"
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
            {SCIENCE_STEPS.map((s) => (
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
                background: !isMobileFrame ? '#0362fe' : '#FFFFFF',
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
                background: isMobileFrame ? '#0362fe' : '#FFFFFF',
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
          className="sco-root"
          style={{
            width: isMobileFrame ? '390px' : '100%',
            minHeight: isMobileFrame ? '780px' : 'calc(100vh - 110px)',
            background: currentStep === '9' ? '#ffffff' : '#f4fafa',
            borderRadius: isMobileFrame ? '28px' : '0',
            border: isMobileFrame ? '8px solid #111827' : 'none',
            boxShadow: isMobileFrame ? '0 20px 50px rgba(0,0,0,0.12)' : 'none',
            display: 'flex',
            flexDirection: 'column',
            padding: '8px',
            boxSizing: 'border-box',
            overflow: 'hidden'
          }}
        >
          <ScienceHeader
            currentStepNumber={stepNumber}
            totalSteps={TOTAL_FLOW_STEPS}
            onBack={handleBack}
          />

          <div style={{ padding: '0 16px' }}>
            {currentStep === '1' && (
              <ScienceFrame1Goal
                selectedOption={formData.goal}
                onSelect={(val) => setFormData((prev) => ({ ...prev, goal: val }))}
                onNext={() => setCurrentStep('2')}
              />
            )}
            {currentStep === '2' && (
              <ScienceFrame2BMI
                weightLbs={formData.weightLbs}
                heightFeet={formData.heightFeet}
                heightInches={formData.heightInches}
                onChangeWeight={(val) => setFormData((prev) => ({ ...prev, weightLbs: val }))}
                onChangeFeet={(val) => setFormData((prev) => ({ ...prev, heightFeet: val }))}
                onChangeInches={(val) => setFormData((prev) => ({ ...prev, heightInches: val }))}
                onNext={() => setCurrentStep('3')}
              />
            )}
            {currentStep === '3' && (
              <ScienceFrame3Details
                dob={formData.dob}
                sex={formData.sex}
                onChangeDob={(val) => setFormData((prev) => ({ ...prev, dob: val }))}
                onSelectSex={(val) => setFormData((prev) => ({ ...prev, sex: val }))}
                onNext={() => setCurrentStep('4')}
              />
            )}
            {currentStep === '4' && (
              <ScienceFrame4Conditions
                selectedConditions={formData.conditions}
                onChangeConditions={(val) => setFormData((prev) => ({ ...prev, conditions: val }))}
                onNext={() => setCurrentStep('5')}
              />
            )}
            {currentStep === '5' && (
              <ScienceFrame5Glp1History
                selectedOption={formData.glp1History}
                onSelect={(val) => setFormData((prev) => ({ ...prev, glp1History: val }))}
                onNext={() => setCurrentStep('6')}
              />
            )}
            {currentStep === '6' && (
              <ScienceFrame6MedicalHistory
                takingOtherMeds={formData.takingOtherMeds}
                otherMedsDetails={formData.otherMedsDetails}
                hasAllergies={formData.hasAllergies}
                allergiesDetails={formData.allergiesDetails}
                onSelectOtherMeds={(val) => setFormData((prev) => ({ ...prev, takingOtherMeds: val }))}
                onChangeOtherMedsDetails={(val) => setFormData((prev) => ({ ...prev, otherMedsDetails: val }))}
                onSelectAllergies={(val) => setFormData((prev) => ({ ...prev, hasAllergies: val }))}
                onChangeAllergiesDetails={(val) => setFormData((prev) => ({ ...prev, allergiesDetails: val }))}
                onNext={() => setCurrentStep('7')}
              />
            )}
            {currentStep === '7' && (
              <ScienceFrame7Contact
                firstName={formData.firstName}
                lastName={formData.lastName}
                email={formData.email}
                phone={formData.phone}
                stateCode={formData.stateCode}
                consent={formData.contactConsent}
                onChangeField={(field, val) => setFormData((prev) => ({ ...prev, [field]: val }))}
                onNext={() => setCurrentStep('8')}
              />
            )}
            {currentStep === '8' && (
              <ScienceFrame8Dosage
                selectedMode={formData.dosageMode}
                onSelectMode={(val) => setFormData((prev) => ({ ...prev, dosageMode: val }))}
                onNext={() => setCurrentStep('9')}
              />
            )}
            {currentStep === '9' && (
              <ScienceFrame9ChoosePlan
                selectedDrug={formData.selectedDrug}
                selectedPlan={formData.selectedPlan}
                onSelectDrug={(val) => setFormData((prev) => ({ ...prev, selectedDrug: val }))}
                onSelectPlan={(val) => setFormData((prev) => ({ ...prev, selectedPlan: val }))}
                onNext={() => setCurrentStep('10')}
              />
            )}
            {currentStep === '10' && (
              <ScienceFrame10Shipping
                shipAddress1={formData.shipAddress1}
                shipAddress2={formData.shipAddress2}
                shipCity={formData.shipCity}
                shipState={formData.shipState}
                shipPostalCode={formData.shipPostalCode}
                onChangeField={(field, val) => setFormData((prev) => ({ ...prev, [field]: val }))}
                onNext={() => setCurrentStep('11')}
              />
            )}
            {currentStep === '11' && (
              <ScienceFrame11Checkout
                selectedDrug={formData.selectedDrug}
                selectedPlan={formData.selectedPlan}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
