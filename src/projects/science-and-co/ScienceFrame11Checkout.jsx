import React, { useState } from 'react';
import { Lock, CreditCard, Check } from 'lucide-react';
import tirzepatideTrioImg from '../../assets/science-and-co/product-tirzepatide-trio.png';
import semaglutideVialImg from '../../assets/science-and-co/plan-b/vial-semaglutide.png';
import klarnaSvg from '../../assets/science-and-co/plan-b/klarna.svg';
import affirmBoxSvg from '../../assets/science-and-co/plan-b/affirm-box.svg';
import affirmSvg from '../../assets/science-and-co/plan-b/affirm.svg';

const PLAN_PRICING = {
  tirzepatide: {
    '3-month': {
      title: 'Tirzepatide Injection (3 months)',
      period: '3 Months Plan',
      renew: 'Renews every 3 months. Cancel anytime before renewal.',
      price: 345,
      img: tirzepatideTrioImg
    },
    monthly: {
      title: 'Tirzepatide Injection (Monthly)',
      period: 'Monthly Plan',
      renew: 'Renews monthly. Cancel anytime before renewal.',
      price: 129,
      img: tirzepatideTrioImg
    },
    '6-month': {
      title: 'Tirzepatide Injection (6 months)',
      period: '6 Months Plan',
      renew: 'Renews every 6 months. Cancel anytime before renewal.',
      price: 654,
      img: tirzepatideTrioImg
    }
  },
  semaglutide: {
    '3-month': {
      title: 'Semaglutide Injection (3 months)',
      period: '3 Months Plan',
      renew: 'Renews every 3 months. Cancel anytime before renewal.',
      price: 267,
      img: semaglutideVialImg
    },
    monthly: {
      title: 'Semaglutide Injection (Monthly)',
      period: 'Monthly Plan',
      renew: 'Renews monthly. Cancel anytime before renewal.',
      price: 99,
      img: semaglutideVialImg
    },
    '6-month': {
      title: 'Semaglutide Injection (6 months)',
      period: '6 Months Plan',
      renew: 'Renews every 6 months. Cancel anytime before renewal.',
      price: 474,
      img: semaglutideVialImg
    }
  }
};

export default function ScienceFrame11Checkout({
  selectedDrug = 'tirzepatide',
  selectedPlan = '3-month'
}) {
  const [couponInput, setCouponInput] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState('');
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [cardNickname, setCardNickname] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const drugPlans = PLAN_PRICING[selectedDrug] || PLAN_PRICING.tirzepatide;
  const planInfo = drugPlans[selectedPlan] || drugPlans['3-month'];
  const finalTotal = Math.max(0, planInfo.price - appliedDiscount);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    setAppliedDiscount(25);
    setCouponMessage(`Code "${code}" applied (-$25)`);
  };

  return (
    <div className="sco-co-wrap">
      <h1 className="sco-co-title">Checkout</h1>

      {/* Order Summary Card */}
      <div className="sco-sum-card">
        <div className="sco-sum-top">
          <img src={planInfo.img} alt={planInfo.title} className="sco-sum-img" />
          <div className="sco-sum-meta">
            <div className="sco-sum-name">{planInfo.title}</div>
            <div className="sco-sum-period">{planInfo.period}</div>
          </div>
          <div className="sco-sum-price">${planInfo.price}</div>
        </div>

        <div className="sco-sum-rule" />

        <div className="sco-sum-row">
          <span>Subtotal</span>
          <span className="sco-sum-v">${planInfo.price}</span>
        </div>
        <div className="sco-sum-row">
          <span>Shipping</span>
          <span className="sco-sum-free">Free</span>
        </div>
        <div className="sco-sum-row">
          <span>Online clinician visit</span>
          <span className="sco-sum-free">Free</span>
        </div>
        {appliedDiscount > 0 && (
          <div className="sco-sum-row">
            <span>Discount</span>
            <span className="sco-sum-free">-${appliedDiscount}</span>
          </div>
        )}

        {/* Discount code */}
        <div style={{ marginTop: '14px' }}>
          <div
            style={{
              fontSize: '14px',
              fontWeight: 500,
              color: '#000000',
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
              marginBottom: '12px'
            }}
          >
            Have a discount code?
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <input
              type="text"
              placeholder="Discount code"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              style={{
                flex: 1,
                height: '52px',
                padding: '0 16px',
                borderRadius: '16px',
                border: '1px solid #d6e7ea',
                background: '#ffffff',
                fontSize: '15px',
                color: '#000000',
                outline: 'none'
              }}
            />
            <button
              type="button"
              onClick={handleApplyCoupon}
              style={{
                background: '#0362fe',
                border: 0,
                borderRadius: '16px',
                color: '#ffffff',
                fontSize: '15px',
                fontWeight: 600,
                padding: '0 24px',
                minHeight: '52px',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              Apply
            </button>
          </div>
          {couponMessage && (
            <div style={{ marginTop: '8px', fontSize: '12.5px', color: '#0e9f6e', fontWeight: 600 }}>
              {couponMessage}
            </div>
          )}
        </div>

        <div className="sco-sum-rule" />

        <div className="sco-sum-total">
          <div>
            <div className="sco-sum-total-label">Today&apos;s total</div>
            <div className="sco-sum-renew">{planInfo.renew}</div>
          </div>
          <div className="sco-sum-total-value">${finalTotal}</div>
        </div>

        <div className="sco-sum-included">
          {[
            'Medication, supplies & overnight shipping included',
            'Unlimited clinician messaging',
            'No hidden or membership fees'
          ].map((item) => (
            <div key={item} className="sco-sum-inc">
              <span
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '999px',
                  background: 'rgba(3, 98, 254, 0.14)',
                  color: '#0362fe',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <Check size={12} strokeWidth={3} />
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Billing Address */}
      <h2 className="sco-co-section-title">Billing Address</h2>
      <label
        htmlFor="sco-same-billing"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontSize: '14px',
          color: '#000000',
          cursor: 'pointer'
        }}
      >
        <input
          id="sco-same-billing"
          type="checkbox"
          checked={sameAsShipping}
          onChange={(e) => setSameAsShipping(e.target.checked)}
          style={{
            width: '18px',
            height: '18px',
            accentColor: '#0362fe',
            cursor: 'pointer'
          }}
        />
        <span>Billing is same as shipping information</span>
      </label>

      {!sameAsShipping && (
        <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input type="text" className="sco-co-input" placeholder="Billing street address" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <input type="text" className="sco-co-input" placeholder="City" />
            <input type="text" className="sco-co-input" placeholder="Zip code" />
          </div>
        </div>
      )}

      {/* Payment Method */}
      <h2 className="sco-co-section-title">Payment Method</h2>

      <div className="sco-co-secure-banner">
        <Lock size={14} />
        <span>All transactions are secure and encrypted.</span>
      </div>

      <div className="sco-co-pm-card">
        {/* Card option */}
        <div className="sco-co-pm-row">
          <button
            type="button"
            onClick={() => setPaymentMethod('card')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              width: '100%',
              background: 'transparent',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              fontSize: '15px',
              fontWeight: 600,
              color: paymentMethod === 'card' ? '#0362fe' : '#111827',
              textAlign: 'left'
            }}
          >
            <CreditCard size={18} />
            <span>Card</span>
          </button>

          {paymentMethod === 'card' && (
            <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input
                type="tel"
                inputMode="numeric"
                className="sco-co-input"
                placeholder="1234 1234 1234 1234"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <input
                  type="tel"
                  inputMode="numeric"
                  className="sco-co-input"
                  placeholder="MM / YY"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                />
                <input
                  type="tel"
                  inputMode="numeric"
                  className="sco-co-input"
                  placeholder="123"
                  value={cardCvc}
                  onChange={(e) => setCardCvc(e.target.value)}
                />
              </div>
              <input
                type="text"
                className="sco-co-input"
                placeholder="Card Nickname (Optional)"
                value={cardNickname}
                onChange={(e) => setCardNickname(e.target.value)}
              />
              <p style={{ margin: '4px 0 0', fontSize: '12px', color: 'rgba(0, 0, 0, 0.5)', lineHeight: 1.4 }}>
                By providing your card information, you allow ScienceCo to charge your card for future payments in accordance with their terms.
              </p>
            </div>
          )}
        </div>

        {/* Klarna */}
        <div className="sco-co-pm-row">
          <button
            type="button"
            onClick={() => setPaymentMethod('klarna')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              width: '100%',
              background: 'transparent',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 500,
              color: paymentMethod === 'klarna' ? '#0362fe' : '#374151',
              textAlign: 'left'
            }}
          >
            <img src={klarnaSvg} alt="Klarna" width="28" height="20" />
            <span>Klarna</span>
          </button>
        </div>

        {/* Affirm */}
        <div className="sco-co-pm-row">
          <button
            type="button"
            onClick={() => setPaymentMethod('affirm')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              width: '100%',
              background: 'transparent',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 500,
              color: paymentMethod === 'affirm' ? '#0362fe' : '#374151',
              textAlign: 'left'
            }}
          >
            <span style={{ position: 'relative', display: 'inline-flex', width: '28px', height: '20px' }}>
              <img src={affirmBoxSvg} alt="" width="28" height="20" />
              <img
                src={affirmSvg}
                alt="Affirm"
                width="20"
                height="8"
                style={{ position: 'absolute', top: '5px', left: '4px' }}
              />
            </span>
            <span>Affirm</span>
          </button>
        </div>

        {/* After Pay */}
        <div className="sco-co-pm-row">
          <button
            type="button"
            onClick={() => setPaymentMethod('afterpay')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              width: '100%',
              background: 'transparent',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 500,
              color: paymentMethod === 'afterpay' ? '#0362fe' : '#374151',
              textAlign: 'left'
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '28px',
                height: '20px',
                borderRadius: '4px',
                background: '#B2FCE4',
                color: '#000000',
                fontSize: '11px',
                fontWeight: 800
              }}
            >
              AP
            </span>
            <span>After Pay</span>
          </button>
        </div>
      </div>

      {/* Assurance & CTA */}
      <div style={{ textAlign: 'center', marginTop: '24px' }}>
        <p style={{ margin: '0 0 16px', fontSize: '13.5px', fontWeight: 500, color: '#0362fe' }}>
          You&apos;re only charged if prescribed.
        </p>

        <button
          type="button"
          onClick={() => setSubmitted(true)}
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '56px',
            border: 0,
            borderRadius: '232px',
            background: submitted ? '#0e9f6e' : '#0362fe',
            color: '#ffffff',
            fontFamily: 'var(--sco-font-body)',
            fontSize: '16px',
            fontWeight: 500,
            cursor: 'pointer'
          }}
        >
          <span>{submitted ? 'Order Submitted (Demo)' : 'Continue to payment'}</span>
          <Lock
            size={15}
            style={{ position: 'absolute', right: '22px' }}
          />
        </button>

        <p style={{ margin: '14px 0 0', fontSize: '12.5px', color: 'rgba(0, 0, 0, 0.55)' }}>
          Secure encrypted payment &middot; Cancel anytime
        </p>
      </div>
    </div>
  );
}
