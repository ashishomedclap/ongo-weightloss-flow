import React, { useState } from 'react';
import { Check, Lock, MapPin, ShieldCheck } from 'lucide-react';
import semaglutideImg from '../../assets/eden/semaglutide-vial.png';
import tirzepatideImg from '../../assets/eden/tirzepatide-vial.png';
import supportLogoImg from '../../assets/eden/eden-support-logo.png';
import whatHappensNextImg from '../../assets/eden/checkout-what-happens-next.png';
import shippingLogoImg from '../../assets/eden/eden-shipping-logo.png';

const PLANS = [
  {
    id: 'semaglutide',
    badge: 'MOST POPULAR',
    name: 'Compounded Semaglutide',
    price: 99,
    image: semaglutideImg,
    bullets: [
      'Single-pathway action',
      'The most-prescribed GLP-1 for weight loss',
      'Once-weekly treatment, if prescribed'
    ]
  },
  {
    id: 'tirzepatide',
    badge: 'ADVANCED OPTION',
    name: 'Compounded Tirzepatide',
    price: 129,
    image: tirzepatideImg,
    bullets: [
      'Dual-pathway action',
      'GLP-1 + GIP support for more intensive goals',
      'Once-weekly treatment, if prescribed'
    ]
  }
];

const US_STATES = [
  'Alabama', 'Arizona', 'California', 'Colorado', 'Florida', 'Georgia',
  'Illinois', 'New Jersey', 'New York', 'North Carolina', 'Ohio', 'Texas', 'Washington'
];

const inputStyle = {
  width: '100%',
  padding: '11px 14px',
  borderRadius: '10px',
  border: '1px solid #E5E5E5',
  backgroundColor: '#FFFFFF',
  fontSize: '14px',
  color: '#1D1D1F',
  outline: 'none',
  boxSizing: 'border-box'
};

export default function EdenFrame25Checkout({ phone }) {
  const [selectedPlan, setSelectedPlan] = useState('semaglutide');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: phone || '(235) 543-4321',
    street: '',
    apt: '',
    city: '',
    state: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const activePlan = PLANS.find((p) => p.id === selectedPlan) || PLANS[0];
  const updateField = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  return (
    <div
      style={{
        maxWidth: '520px',
        width: '100%',
        margin: '0 auto',
        padding: '20px 20px 44px',
        display: 'flex',
        flexDirection: 'column',
        gap: '28px',
        flex: 1
      }}
    >
      {/* Plan Selection */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <p style={{ margin: '0 0 6px', fontSize: '13px', fontWeight: 600, color: '#1D1D1F' }}>
            Your assessment is ready for provider review
          </p>
          <h1 style={{ margin: 0, fontSize: '26px', fontWeight: 700, lineHeight: 1.25, color: '#1D1D1F' }}>
            Choose the plan that feels right for you
          </h1>
        </div>

        {PLANS.map((plan) => {
          const isSelected = selectedPlan === plan.id;
          return (
            <div
              key={plan.id}
              style={{
                borderRadius: '20px',
                backgroundColor: '#FFFFFF',
                border: isSelected ? '2px solid #1D1D1F' : '1px solid #E5E5E5',
                overflow: 'hidden',
                boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
              }}
            >
              <div style={{ height: '190px', overflow: 'hidden', backgroundColor: '#163828' }}>
                <img
                  src={plan.image}
                  alt={plan.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              <div style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#1B5E3F', letterSpacing: '0.03em' }}>
                    {plan.badge}
                  </div>
                  <div style={{ fontSize: '20px', fontWeight: 700, color: '#1D1D1F', marginTop: '2px' }}>
                    {plan.name}
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: '#EAEAEA',
                    borderRadius: '12px',
                    padding: '12px',
                    textAlign: 'center',
                    color: '#1D1D1F'
                  }}
                >
                  <span style={{ fontSize: '28px', fontWeight: 700 }}>${plan.price}</span>
                  <span style={{ fontSize: '14px', fontWeight: 500, marginLeft: '2px' }}>/month</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {plan.bullets.map((b) => (
                    <div key={b} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#4B5563' }}>
                      <Check size={14} color="#4B5563" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPlan(plan.id)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '9999px',
                    border: 'none',
                    backgroundColor: isSelected ? '#1D1D1F' : '#ECECEC',
                    color: isSelected ? '#FFFFFF' : '#1D1D1F',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  {isSelected ? 'Selected' : 'Select this option'}
                </button>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    fontSize: '11.5px',
                    color: '#1B5E3F',
                    fontWeight: 600
                  }}
                >
                  <ShieldCheck size={14} />
                  <span>Backed by Eden&apos;s Weight Loss Warranty*</span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Warranty Banner */}
        <div
          style={{
            borderRadius: '14px',
            padding: '14px 16px',
            background: 'linear-gradient(90deg, #f3e7e9 0%, #e3eeff 100%)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}
        >
          <img src={supportLogoImg} alt="Eden Warranty" style={{ width: '44px', height: '44px', objectFit: 'contain', flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#1D1D1F' }}>
              Eden&apos;s money back warranty
            </div>
            <div style={{ fontSize: '11.5px', color: '#4B5563', marginTop: '2px' }}>
              Follow the plan and lose 10% in 6 months, or get your money back.*
            </div>
          </div>
        </div>
      </div>

      {/* What Happens Next */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div>
          <p style={{ margin: '0 0 4px', fontSize: '13px', fontWeight: 600, color: '#1D1D1F' }}>
            Congratulations on taking the first step.
          </p>
          <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 700, color: '#1D1D1F' }}>
            What happens next
          </h2>
        </div>

        <div style={{ borderRadius: '18px', overflow: 'hidden', height: '240px' }}>
          <img
            src={whatHappensNextImg}
            alt="What happens next"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', color: '#1D1D1F' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '9999px', backgroundColor: '#1D1D1F', flexShrink: 0 }} />
            <span><strong>Once you submit this form</strong>, our care team does the rest</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '9999px', backgroundColor: '#1D1D1F', flexShrink: 0 }} />
            <span>A <strong>licensed medical provider</strong> reviews your info within 48hs</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '9999px', backgroundColor: '#1D1D1F', flexShrink: 0 }} />
            <span>If prescribed, <strong>your Rx ships expedited for free</strong></span>
          </div>
        </div>
      </div>

      {/* Checkout Form Card */}
      <div
        style={{
          borderRadius: '20px',
          backgroundColor: '#FAF3E7',
          padding: '20px 18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}
      >
        {/* Personal Information */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ fontSize: '16px', fontWeight: 700, color: '#1D1D1F' }}>Personal Information</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: '#1D1D1F' }}>
                First Name
              </label>
              <input
                type="text"
                placeholder="Type your first name"
                value={form.firstName}
                onChange={(e) => updateField('firstName', e.target.value)}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: '#1D1D1F' }}>
                Last Name
              </label>
              <input
                type="text"
                placeholder="Type your last name"
                value={form.lastName}
                onChange={(e) => updateField('lastName', e.target.value)}
                style={inputStyle}
              />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: '#1D1D1F' }}>
              Phone Number
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              style={inputStyle}
            />
          </div>
        </div>

        {/* Shipping Information */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ fontSize: '16px', fontWeight: 700, color: '#1D1D1F' }}>Shipping Information</div>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: '#1D1D1F' }}>
              Street Address
            </label>
            <div style={{ position: 'relative' }}>
              <MapPin size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
              <input
                type="text"
                placeholder="Start typing your address..."
                value={form.street}
                onChange={(e) => updateField('street', e.target.value)}
                style={{ ...inputStyle, paddingLeft: '34px' }}
              />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: '#1D1D1F' }}>
              Apartment, suite, etc. (optional)
            </label>
            <input
              type="text"
              placeholder="Apt, Suite, etc."
              value={form.apt}
              onChange={(e) => updateField('apt', e.target.value)}
              style={inputStyle}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: '#1D1D1F' }}>
                City
              </label>
              <input
                type="text"
                placeholder="City"
                value={form.city}
                onChange={(e) => updateField('city', e.target.value)}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: '#1D1D1F' }}>
                State
              </label>
              <select
                value={form.state}
                onChange={(e) => updateField('state', e.target.value)}
                style={inputStyle}
              >
                <option value="">Select State</option>
                {US_STATES.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: '#1D1D1F' }}>
              ZIP Code
            </label>
            <input
              type="text"
              placeholder="ZIP Code"
              value={form.zip}
              onChange={(e) => updateField('zip', e.target.value)}
              style={inputStyle}
            />
          </div>
        </div>

        {/* Free Expedited Shipping Banner */}
        <div
          style={{
            borderRadius: '14px',
            padding: '14px 16px',
            background: 'linear-gradient(90deg, #f3e7e9 0%, #e3eeff 100%)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}
        >
          <img src={shippingLogoImg} alt="Free expedited shipping" style={{ width: '42px', height: '42px', objectFit: 'contain', flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#1D1D1F' }}>
              Free expedited shipping
            </div>
            <div style={{ fontSize: '11.5px', color: '#4B5563', marginTop: '2px' }}>
              Prepared with care, just for you.
            </div>
          </div>
        </div>

        {/* Billing Address */}
        <div>
          <div style={{ fontSize: '15px', fontWeight: 700, color: '#1D1D1F', marginBottom: '8px' }}>
            Billing Address
          </div>
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E5E5E5',
              borderRadius: '12px',
              padding: '12px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '13.5px',
              color: '#1D1D1F'
            }}
          >
            <span>Same as shipping address</span>
            <span
              style={{
                width: '18px',
                height: '18px',
                borderRadius: '9999px',
                border: '1.5px solid #1D1D1F',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <span style={{ width: '10px', height: '10px', borderRadius: '9999px', backgroundColor: '#1D1D1F' }} />
            </span>
          </div>
        </div>

        {/* Payment Method */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontSize: '15px', fontWeight: 700, color: '#1D1D1F' }}>Choose payment method</div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E5E5E5',
              borderRadius: '14px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            <button
              type="button"
              onClick={() => setPaymentMethod('card')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: 'transparent',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 600,
                color: '#1D1D1F'
              }}
            >
              <span
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '9999px',
                  border: paymentMethod === 'card' ? '5px solid #2563EB' : '1.5px solid #D1D5DB',
                  boxSizing: 'border-box'
                }}
              />
              <span>Card</span>
            </button>

            {paymentMethod === 'card' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: '#1D1D1F' }}>
                    Card number
                  </label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={form.cardNumber}
                    onChange={(e) => updateField('cardNumber', e.target.value)}
                    style={inputStyle}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: '#1D1D1F' }}>
                      Expiry date
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={form.expiry}
                      onChange={(e) => updateField('expiry', e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: '#1D1D1F' }}>
                      CVV
                    </label>
                    <input
                      type="text"
                      placeholder="3 digits"
                      value={form.cvv}
                      onChange={(e) => updateField('cvv', e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setPaymentMethod('apple')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: 'transparent',
                border: 'none',
                borderTop: '1px solid #F3F4F6',
                paddingTop: '10px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 600,
                color: '#1D1D1F'
              }}
            >
              <span
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '9999px',
                  border: paymentMethod === 'apple' ? '5px solid #2563EB' : '1.5px solid #D1D5DB',
                  boxSizing: 'border-box'
                }}
              />
              <span>Apple Pay</span>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod('google')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: 'transparent',
                border: 'none',
                borderTop: '1px solid #F3F4F6',
                paddingTop: '10px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 600,
                color: '#1D1D1F'
              }}
            >
              <span
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '9999px',
                  border: paymentMethod === 'google' ? '5px solid #2563EB' : '1.5px solid #D1D5DB',
                  boxSizing: 'border-box'
                }}
              />
              <span>Google Pay</span>
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', color: '#71717A' }}>
            <Lock size={12} />
            <span>256-bit SSL encryption • Powered by Stripe</span>
          </div>
        </div>

        {/* Summary & Submit */}
        <div
          style={{
            borderRadius: '12px',
            backgroundColor: '#E4EDFF',
            padding: '12px 14px',
            textAlign: 'center',
            fontSize: '12.5px',
            fontWeight: 500,
            color: '#1D1D1F'
          }}
        >
          Card won&apos;t be charged for medication until you are medically approved.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', color: '#4B5563' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Medication</span>
            <strong style={{ color: '#1D1D1F' }}>${activePlan.price}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Money back warranty</span>
            <strong style={{ color: '#1D1D1F' }}>Free</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Expedited shipping</span>
            <strong style={{ color: '#1D1D1F' }}>Free</strong>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              borderTop: '1px solid #E5DEC9',
              paddingTop: '10px',
              fontWeight: 700,
              color: '#1D1D1F',
              fontSize: '15px'
            }}
          >
            <span>Total due if approved</span>
            <span>${activePlan.price}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSubmitted(true)}
          style={{
            width: '100%',
            padding: '15px',
            borderRadius: '9999px',
            border: 'none',
            backgroundColor: submitted ? '#1B5E3F' : '#96B89A',
            color: '#FFFFFF',
            fontSize: '15px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          {submitted ? 'Plan Submitted for Review ✓' : 'Submit my plan for review'}
        </button>

        <p style={{ margin: 0, textAlign: 'center', fontSize: '11.5px', fontStyle: 'italic', color: '#71717A' }}>
          Medication cost refunded if not prescribed.
        </p>
      </div>

      <p style={{ margin: 0, fontSize: '10.5px', lineHeight: 1.45, color: '#9CA3AF' }}>
        *Warranty applies to Compounded Semaglutide and Tirzepatide plans only. See Terms of Service for additional details. By clicking &apos;Submit my plan for review&apos; you agree to our Terms of Service and Privacy Policy.
      </p>
    </div>
  );
}
