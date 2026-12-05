import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Home, MapPin, Star, Store } from 'lucide-react';
import { PHARMACY_CHAINS, STORE_LOCATIONS, TREATMENTS } from './goodRxData';
import securityBadgeImg from '../../assets/good-rx/security-badge.svg';
import atomImg from '../../assets/good-rx/atom.svg';
import medalImg from '../../assets/good-rx/medal.svg';
import idFocusImg from '../../assets/good-rx/id-focus.gif';
import selfieCameraImg from '../../assets/good-rx/selfie-camera.gif';

export function GoodRxTreatmentPrefStep({ formData, updateField, onNext }) {
  return (
    <div>
      <h1 className="grx-h2 center" style={{ fontSize: 28, marginBottom: 6 }}>
        Select your treatment preference
      </h1>
      <p className="grx-subtitle center" style={{ marginBottom: 24 }}>
        We&apos;ll pass this along to your healthcare team.
      </p>

      <div className="grx-med-grid">
        {TREATMENTS.map((med) => {
          const isSelected = formData.selectedTreatment === med.id;
          return (
            <div
              key={med.id}
              className={`grx-med-card ${med.featured ? 'featured' : ''}`}
              style={isSelected && !med.featured ? { border: '2px solid #12110f' } : undefined}
            >
              <div>
                {med.featured ? (
                  <>
                    <div className="grx-med-featured-banner">
                      <Star size={14} fill="#ffffff" /> Featured offer
                    </div>
                    <div className="grx-med-featured-arc">
                      <img src={med.img} alt={med.name} className="grx-med-featured-img" />
                    </div>
                  </>
                ) : (
                  <div className="grx-med-circle-wrap">
                    <img src={med.img} alt={med.name} className="grx-med-circle-img" />
                  </div>
                )}

                <div className="grx-med-body">
                  {med.badge && <span className="grx-med-badge">{med.badge}</span>}
                  <h2 className="grx-med-title">{med.name}</h2>
                  <p className="grx-med-sub">{med.subtitle}</p>
                  <div className="grx-med-tags">
                    {med.tags.map((tag) => (
                      <span key={tag} className="grx-med-tag">
                        {tag === 'Pharmacy pickup' ? <MapPin size={12} /> : <Home size={12} />}
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="grx-med-footer">
                    <div className="grx-med-price-col">
                      <div className="grx-med-as-low">As low as</div>
                      <div className="grx-med-price">{med.price}</div>
                    </div>
                    <button
                      type="button"
                      className={`grx-med-select-btn ${med.featured ? 'primary' : ''}`}
                      onClick={() => {
                        updateField('selectedTreatment', med.id);
                        onNext();
                      }}
                    >
                      Select <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          maxWidth: 580,
          margin: '0 auto',
          textAlign: 'center',
          fontSize: 12,
          lineHeight: 1.55,
          color: '#4b4943',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <p style={{ margin: 0 }}>
          * Prices are estimates based on your preferred medication, dosage and shipping frequency. All plans are subject to healthcare professional approval and may be subject to change based on the professional&apos;s clinical judgment.
        </p>
        <p style={{ margin: 0 }}>
          Wegovy® tablet offer applies only to 1.5 mg. 4 mg dose is $199/month. Higher doses start at $299/month.
        </p>
        <p style={{ margin: 0 }}>
          Foundayo™ offer applies only to 0.8 and 2.5 mg dose until 12/31/26. 5.5 mg dose is $199 until 12/31/26 (higher doses are $299/month).
        </p>
        <p style={{ margin: 0 }}>
          Zepbound® KwikPen® offer applies only to 10mg pen (four 2.5mg doses). 20mg pens (four 5mg doses) are $399; higher doses (30mg+ pens) are $449/month. Card expires and savings end 12/31/26.
        </p>
      </div>
    </div>
  );
}

export function GoodRxPharmacyChainStep({ formData, updateField, onNext, onBack }) {
  return (
    <div>
      <button type="button" className="grx-back-link" onClick={onBack}>
        <ArrowLeft size={16} />
        Back
      </button>

      <h1 className="grx-h2" style={{ marginBottom: 4 }}>What&apos;s your preferred pharmacy?</h1>
      <p className="grx-subtitle" style={{ marginBottom: 14 }}>
        You&apos;ll choose a store location in the next step.
      </p>

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          fontSize: 14,
          fontWeight: 600,
          marginBottom: 16,
        }}
      >
        <MapPin size={15} />
        <span>Beverly Hills</span>
        <ChevronDown size={14} />
      </div>

      <div className="grx-options-list">
        {PHARMACY_CHAINS.map((chain) => {
          const isSelected = formData.selectedPharmacyChain === chain.id;
          return (
            <button
              key={chain.id}
              type="button"
              className={`grx-pharmacy-card ${isSelected ? 'selected' : ''}`}
              onClick={() => {
                updateField('selectedPharmacyChain', chain.id);
                onNext();
              }}
            >
              <span className="grx-pharmacy-left">
                <img src={chain.logo} alt={chain.name} className="grx-pharmacy-logo" />
                <span style={{ fontWeight: 500, fontSize: 15 }}>{chain.name}</span>
              </span>
              <span style={{ fontWeight: 600, fontSize: 15 }}>{chain.price}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function GoodRxPharmacyStoreStep({ formData, updateField, onNext, onBack }) {
  const chain = PHARMACY_CHAINS.find((c) => c.id === formData.selectedPharmacyChain) || PHARMACY_CHAINS[0];

  return (
    <div>
      <button type="button" className="grx-back-link" onClick={onBack}>
        <ArrowLeft size={16} />
        Back
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <img src={chain.logo} alt={chain.name} className="grx-pharmacy-logo" />
        <span style={{ fontSize: 18, fontWeight: 600 }}>{chain.name}</span>
      </div>

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          fontSize: 14,
          fontWeight: 600,
          marginBottom: 14,
        }}
      >
        <MapPin size={15} />
        <span>Beverly Hills</span>
        <ChevronDown size={14} />
      </div>

      <p style={{ fontSize: 13, color: '#5c5a53', margin: '0 0 12px' }}>Nearby locations</p>

      <div className="grx-options-list">
        {STORE_LOCATIONS.map((loc) => {
          const isSelected = formData.selectedStoreId === loc.id;
          return (
            <button
              key={loc.id}
              type="button"
              className={`grx-option-card ${isSelected ? 'selected' : ''}`}
              style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}
              onClick={() => {
                updateField('selectedStoreId', loc.id);
                onNext();
              }}
            >
              <span style={{ fontSize: 12, color: '#5c5a53' }}>{loc.distance}</span>
              <span style={{ fontSize: 15, fontWeight: 500 }}>{loc.street}</span>
              <span style={{ fontSize: 14, color: '#4b4943' }}>{loc.cityStateZip}</span>
            </button>
          );
        })}
      </div>

      <button type="button" className="grx-btn-primary" onClick={onNext}>
        Continue
      </button>
    </div>
  );
}

export function GoodRxGreatChoiceStep({ onNext }) {
  const items = [
    {
      img: securityBadgeImg,
      title: 'FDA approved',
      desc: 'Vetted through rigorous clinical review',
    },
    {
      img: atomImg,
      title: 'No compounds',
      desc: 'Real, brand-name medication from trusted manufacturers',
    },
    {
      img: medalImg,
      title: 'Effective results',
      desc: 'Proven to help people lose weight in clinical trials',
    },
  ];

  return (
    <div style={{ paddingTop: 12 }}>
      <h1 className="grx-h1">Great choice!</h1>
      <p className="grx-subtitle" style={{ marginBottom: 26 }}>
        At GoodRx, we only offer treatments you can trust.
      </p>

      {items.map((item) => (
        <div key={item.title} className="grx-trust-row">
          <div className="grx-trust-icon">
            <img src={item.img} alt="" style={{ width: 22, height: 22 }} />
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 2 }}>{item.title}</div>
            <div style={{ fontSize: 14, color: '#4b4943', lineHeight: 1.4 }}>{item.desc}</div>
          </div>
        </div>
      ))}

      <div style={{ marginTop: 28 }}>
        <button type="button" className="grx-btn-primary" onClick={onNext}>
          Continue
        </button>
      </div>
    </div>
  );
}

export function GoodRxIdUploadStep({ mode, formData, updateField, onNext, onBack }) {
  const isPhotoId = mode === 'id';
  const uploaded = isPhotoId ? formData.idUploaded : formData.selfieUploaded;
  const fieldKey = isPhotoId ? 'idUploaded' : 'selfieUploaded';

  const tips = isPhotoId
    ? [
        'Clearly shows your entire ID',
        'Is not cropped, blurry, or dark',
        'Includes your photo, date of birth, and full name',
      ]
    : [
        'Clearly shows your face',
        'Is not edited, filtered, blurry, or dark',
        'Only includes you in the photo',
      ];

  return (
    <div>
      <button type="button" className="grx-back-link" onClick={onBack}>
        <ArrowLeft size={16} />
        Back
      </button>

      <p className="grx-step-kicker">{isPhotoId ? 'Step 1 of 2' : 'Step 2 of 2'}</p>
      <h1 className="grx-h2" style={{ marginBottom: 8 }}>
        {isPhotoId ? 'Upload a photo ID' : 'Upload a photo of your face'}
      </h1>
      <p className="grx-subtitle" style={{ marginBottom: 20 }}>
        {isPhotoId
          ? 'Take or upload an image of a government-issued photo ID, like a driver’s license or passport.'
          : 'Take or upload a clear selfie so your healthcare team can verify your identity.'}
      </p>

      <div className="grx-upload-card">
        <div className="grx-upload-media">
          <img
            src={isPhotoId ? idFocusImg : selfieCameraImg}
            alt={isPhotoId ? 'Photo ID illustration' : 'Selfie illustration'}
            className="grx-upload-gif"
          />
        </div>
        <div className="grx-upload-tips">
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>Tips for a good photo</div>
          {tips.map((tip) => (
            <div key={tip} className="grx-tip-item">
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  background: '#0d6e6e',
                  color: '#ffffff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Check size={12} strokeWidth={3} />
              </span>
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </div>

      {uploaded && (
        <div
          style={{
            background: '#edf7ed',
            border: '1px solid #9fd49f',
            color: '#1b5e20',
            borderRadius: 10,
            padding: '10px 14px',
            fontSize: 14,
            fontWeight: 600,
            marginBottom: 14,
          }}
        >
          ✓ {isPhotoId ? 'Photo ID attached (driver_license_sample.jpg)' : 'Selfie photo attached (selfie_sample.jpg)'}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button
          type="button"
          className="grx-btn-primary"
          onClick={() => {
            updateField(fieldKey, true);
            onNext();
          }}
        >
          {uploaded ? 'Continue' : 'Select photo'}
        </button>
        <button
          type="button"
          className="grx-btn-outline"
          onClick={() => {
            updateField(fieldKey, true);
            onNext();
          }}
        >
          Take photo
        </button>
      </div>
    </div>
  );
}

export function GoodRxPhoneStep({ formData, updateField, onNext, onBack }) {
  return (
    <div>
      <button type="button" className="grx-back-link" onClick={onBack}>
        <ArrowLeft size={16} />
        Back
      </button>

      <h1 className="grx-h2">What’s your phone number?</h1>
      <p className="grx-subtitle">
        Provide a phone number where you can receive both text messages and calls from your healthcare team.
      </p>

      <div className="grx-field" style={{ marginBottom: 22 }}>
        <label className="grx-field-label" htmlFor="grx-phone">Mobile phone number</label>
        <input
          id="grx-phone"
          className="grx-field-input"
          value={formData.phone}
          onChange={(e) => updateField('phone', e.target.value)}
        />
      </div>

      <button type="button" className="grx-btn-primary" onClick={onNext}>
        Continue
      </button>
    </div>
  );
}

export function GoodRxAddressStep({ formData, updateField, onNext, onBack }) {
  return (
    <div>
      <button type="button" className="grx-back-link" onClick={onBack}>
        <ArrowLeft size={16} />
        Back
      </button>

      <h1 className="grx-h2">What&apos;s your home address?</h1>
      <p className="grx-subtitle">We need this to complete your profile.</p>

      <div className="grx-field-grid-2">
        <div className="grx-field">
          <label className="grx-field-label" htmlFor="grx-addr-fn">First name</label>
          <input
            id="grx-addr-fn"
            className="grx-field-input"
            value={formData.firstName}
            onChange={(e) => updateField('firstName', e.target.value)}
          />
        </div>
        <div className="grx-field">
          <label className="grx-field-label" htmlFor="grx-addr-ln">Last name</label>
          <input
            id="grx-addr-ln"
            className="grx-field-input"
            value={formData.lastName}
            onChange={(e) => updateField('lastName', e.target.value)}
          />
        </div>
      </div>

      <div className="grx-field">
        <label className="grx-field-label" htmlFor="grx-addr-line1">Address</label>
        <input
          id="grx-addr-line1"
          className="grx-field-input"
          placeholder="434 STATE ST"
          value={formData.addressLine1}
          onChange={(e) => updateField('addressLine1', e.target.value)}
        />
      </div>

      <div className="grx-field">
        <label className="grx-field-label" htmlFor="grx-addr-line2">Apartment, suite, etc.</label>
        <input
          id="grx-addr-line2"
          className="grx-field-input"
          placeholder="Optional"
          value={formData.addressLine2}
          onChange={(e) => updateField('addressLine2', e.target.value)}
        />
      </div>

      <div className="grx-field-grid-2">
        <div className="grx-field">
          <label className="grx-field-label" htmlFor="grx-city">City</label>
          <input
            id="grx-city"
            className="grx-field-input"
            value={formData.city}
            onChange={(e) => updateField('city', e.target.value)}
          />
        </div>
        <div className="grx-field">
          <label className="grx-field-label" htmlFor="grx-state">State</label>
          <input
            id="grx-state"
            className="grx-field-input"
            value={formData.state}
            onChange={(e) => updateField('state', e.target.value)}
          />
        </div>
      </div>

      <div className="grx-field" style={{ marginBottom: 22 }}>
        <label className="grx-field-label" htmlFor="grx-addr-zip">ZIP code</label>
        <input
          id="grx-addr-zip"
          className="grx-field-input"
          value={formData.zip}
          onChange={(e) => updateField('zip', e.target.value)}
        />
      </div>

      <button type="button" className="grx-btn-primary" onClick={onNext}>
        Continue
      </button>
    </div>
  );
}

export function GoodRxConfirmAddressStep({ formData, updateField, onNext, onBack }) {
  const fullName = `${formData.firstName || 'John'} ${formData.lastName || 'Powell'}`;
  const line1 = formData.addressLine1 || '434 STATE ST';
  const line2 = formData.addressLine2 || 'Street Avenue';
  const cityStateZip = `${formData.city || 'Reno'}, ${formData.state || 'NV'} ${formData.zip || '89501'}`;

  return (
    <div>
      <button type="button" className="grx-back-link" onClick={onBack}>
        <ArrowLeft size={16} />
        Back
      </button>

      <h1 className="grx-h2" style={{ marginBottom: 18 }}>Confirm address</h1>

      <div className="grx-options-list">
        <button
          type="button"
          className={`grx-option-card ${formData.addressChoice === 'entered' ? 'selected' : ''}`}
          style={{ alignItems: 'flex-start' }}
          onClick={() => updateField('addressChoice', 'entered')}
        >
          <span className={`grx-radio-dot ${formData.addressChoice === 'entered' ? 'checked' : ''}`} style={{ marginTop: 2 }} />
          <div>
            <div style={{ fontWeight: 700, marginBottom: 4 }}>You entered</div>
            <div style={{ fontSize: 14, color: '#4b4943', lineHeight: 1.45 }}>
              {fullName}<br />
              {line1}<br />
              {line2}<br />
              {cityStateZip.toUpperCase()}
            </div>
          </div>
        </button>

        <button
          type="button"
          className={`grx-option-card ${formData.addressChoice === 'recommended' ? 'selected' : ''}`}
          style={{ alignItems: 'flex-start' }}
          onClick={() => updateField('addressChoice', 'recommended')}
        >
          <span className={`grx-radio-dot ${formData.addressChoice === 'recommended' ? 'checked' : ''}`} style={{ marginTop: 2 }} />
          <div>
            <div style={{ fontWeight: 700, marginBottom: 4 }}>Recommended</div>
            <div style={{ fontSize: 14, color: '#4b4943', lineHeight: 1.45 }}>
              {fullName}<br />
              {line1} {line2}<br />
              {cityStateZip}
            </div>
          </div>
        </button>
      </div>

      <button type="button" className="grx-btn-primary" onClick={onNext}>
        Confirm
      </button>
    </div>
  );
}

export function GoodRxCheckoutStep({ formData, onBack }) {
  const [cardNumber, setCardNumber] = useState('1234 1234 1234 1234');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const med = TREATMENTS.find((t) => t.id === formData.selectedTreatment) || TREATMENTS[3];
  const chain = PHARMACY_CHAINS.find((c) => c.id === formData.selectedPharmacyChain) || PHARMACY_CHAINS[0];
  const store = STORE_LOCATIONS.find((l) => l.id === formData.selectedStoreId) || STORE_LOCATIONS[3];

  return (
    <div>
      <button type="button" className="grx-back-link" onClick={onBack}>
        <ArrowLeft size={16} />
        Back
      </button>

      <h1 className="grx-h2" style={{ marginBottom: 18 }}>Finalize your subscription</h1>

      <div className="grx-summary-box">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingBottom: 14, borderBottom: '1px solid #eceae2' }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              background: '#005b8e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 6,
              flexShrink: 0,
            }}
          >
            <img src={med.img} alt={med.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700 }}>{med.name}</div>
            <div style={{ fontSize: 13, color: '#5c5a53' }}>28-day supply</div>
          </div>
        </div>

        <div className="grx-summary-row">
          <span>Weight loss treatment (monthly)</span>
          <span>$39.00</span>
        </div>
        <div className="grx-summary-row" style={{ fontWeight: 700 }}>
          <span>Due now</span>
          <span>$39.00</span>
        </div>
      </div>

      <h2 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 4px' }}>Payment</h2>
      <p style={{ fontSize: 13, color: '#5c5a53', margin: '0 0 14px' }}>
        All transactions are secure and encrypted.
      </p>

      <div className="grx-field">
        <label className="grx-field-label" htmlFor="grx-card">Card number</label>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <input
            id="grx-card"
            className="grx-field-input"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
          />
          <div style={{ display: 'flex', gap: 4, flexShrink: 0, fontSize: 10, fontWeight: 700 }}>
            <span style={{ background: '#1a1f71', color: '#fff', padding: '2px 5px', borderRadius: 3 }}>VISA</span>
            <span style={{ background: '#eb001b', color: '#fff', padding: '2px 5px', borderRadius: 3 }}>MC</span>
            <span style={{ background: '#006fcf', color: '#fff', padding: '2px 5px', borderRadius: 3 }}>AMEX</span>
          </div>
        </div>
      </div>

      <div className="grx-field-grid-2" style={{ marginBottom: 16 }}>
        <div className="grx-field">
          <label className="grx-field-label" htmlFor="grx-exp">Expiration date</label>
          <input
            id="grx-exp"
            className="grx-field-input"
            placeholder="MM / YY"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
          />
        </div>
        <div className="grx-field">
          <label className="grx-field-label" htmlFor="grx-cvc">Security code</label>
          <input
            id="grx-cvc"
            className="grx-field-input"
            placeholder="CVC"
            value={cvc}
            onChange={(e) => setCvc(e.target.value)}
          />
        </div>
      </div>

      <h2 style={{ fontSize: 18, fontWeight: 700, margin: '8px 0 4px' }}>Pharmacy pickup</h2>
      <p style={{ fontSize: 13, color: '#5c5a53', margin: '0 0 14px' }}>
        You&apos;ll pay for your medication at the pharmacy.
      </p>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          padding: '12px 0 18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img src={chain.logo} alt={chain.name} className="grx-pharmacy-logo" />
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Store size={14} /> {chain.name}
            </div>
            <div style={{ fontSize: 12, color: '#5c5a53' }}>
              {store.street}, {store.cityStateZip}
            </div>
          </div>
        </div>
        <div style={{ fontSize: 15, fontWeight: 600 }}>{med.pharmacyPrice}.00</div>
      </div>

      <p className="grx-legal-links" style={{ marginBottom: 20 }}>
        By continuing, you agree to automatic renewal at <strong>$39.00/mo.</strong> until canceled. Cancel 1 day before renewal by visiting the treatment plan page from your GoodRx account dashboard and selecting &ldquo;Cancel&rdquo; to avoid further charges. Prescription costs are separate. You also agree to the{' '}
        <a href="#terms" onClick={(e) => e.preventDefault()}>GoodRx Care Direct Terms</a> and our{' '}
        <a href="#selfpay" onClick={(e) => e.preventDefault()}>Agreement for Self Payment of Services</a>.{' '}
        <strong>GoodRx is NOT insurance.</strong>
      </p>

      {submitted ? (
        <div
          style={{
            background: '#edf7ed',
            border: '1px solid #9fd49f',
            color: '#1b5e20',
            borderRadius: 12,
            padding: '14px 16px',
            fontSize: 14,
            fontWeight: 600,
            textAlign: 'center',
          }}
        >
          ✓ Subscription request submitted ($39.00/mo clinical care + pharmacy pickup at {chain.name}).
        </div>
      ) : (
        <button type="button" className="grx-btn-primary" onClick={() => setSubmitted(true)}>
          Subscribe
        </button>
      )}
    </div>
  );
}
