import React, { useState } from 'react';
import { Lock, CreditCard, Tag } from 'lucide-react';
import semaVialsImg from '../../assets/rx-saludable/sema-3vials.webp';
import tirzVialsImg from '../../assets/rx-saludable/tirz-3vials.webp';

const SUMMARY_DATA = {
  semaglutide: {
    name: 'Semaglutide',
    img: semaVialsImg,
    plans: {
      monthly: { delivery: 'Monthly', savings: '$200', wasMo: '$299', mo: '$99/mo', wasTotal: '$299', total: '$99' },
      '3-month': { delivery: 'Every 3 months', savings: '$440', wasMo: '$299', mo: '$152/mo', wasTotal: '$897', total: '$457' },
      '6-month': { delivery: 'Every 6 months', savings: '$900', wasMo: '$299', mo: '$149/mo', wasTotal: '$1,794', total: '$894' },
      '12-month': { delivery: 'Every 12 months', savings: '$1,960', wasMo: '$299', mo: '$135/mo', wasTotal: '$3,588', total: '$1,620' }
    }
  },
  tirzepatide: {
    name: 'Tirzepatide',
    img: tirzVialsImg,
    plans: {
      monthly: { delivery: 'Monthly', savings: '$200', wasMo: '$399', mo: '$199/mo', wasTotal: '$399', total: '$199' },
      '3-month': { delivery: 'Every 3 months', savings: '$540', wasMo: '$399', mo: '$249/mo', wasTotal: '$1,197', total: '$747' },
      '6-month': { delivery: 'Every 6 months', savings: '$1,080', wasMo: '$399', mo: '$229/mo', wasTotal: '$2,394', total: '$1,374' },
      '12-month': { delivery: 'Every 12 months', savings: '$2,280', wasMo: '$399', mo: '$199/mo', wasTotal: '$4,788', total: '$2,388' }
    }
  }
};

export default function RxSaludableFrame17Checkout({
  selectedDrug = 'semaglutide',
  selectedPlan = '3-month'
}) {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [submitted, setSubmitted] = useState(false);

  const drug = SUMMARY_DATA[selectedDrug] || SUMMARY_DATA.semaglutide;
  const plan = drug.plans[selectedPlan] || drug.plans['3-month'];

  return (
    <div style={{ width: '100%', maxWidth: '560px', margin: '10px auto 40px', padding: '0 16px', boxSizing: 'border-box' }}>
      {/* Mint Summary Card */}
      <div
        style={{
          background: '#CBE3DC',
          borderRadius: '12px',
          padding: '22px 24px',
          textAlign: 'center'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
          <img
            src={drug.img}
            alt={drug.name}
            style={{ width: '160px', height: '84px', borderRadius: '10px', objectFit: 'cover', background: '#ffffff' }}
          />
        </div>

        <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#0F172A', margin: '0 0 14px' }}>
          Your Treatment Details
        </h2>

        <div
          style={{
            background: 'rgba(255, 255, 255, 0.35)',
            borderRadius: '10px',
            padding: '14px 16px',
            textAlign: 'left',
            fontSize: '13.5px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#4B5563' }}>Medication:</span>
            <span style={{ fontWeight: 700, color: '#0F172A' }}>{drug.name}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#4B5563' }}>Payment &amp; delivery:</span>
            <span style={{ fontWeight: 700, color: '#0F172A' }}>{plan.delivery}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#4B5563' }}>Total Savings:</span>
            <span style={{ fontWeight: 700, color: '#15803D' }}>{plan.savings}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#4B5563' }}>Shipping:</span>
            <span style={{ fontWeight: 700, color: '#15803D' }}>FREE</span>
          </div>
          <div style={{ borderTop: '1px solid rgba(15, 23, 42, 0.12)', margin: '4px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ color: '#4B5563' }}>Monthly Price:</span>
            <span>
              <span style={{ textDecoration: 'line-through', color: '#15803D', marginRight: '6px' }}>{plan.wasMo}</span>
              <span style={{ fontWeight: 800, fontSize: '16px', color: '#0F172A' }}>{plan.mo}</span>
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontWeight: 700, color: '#0F172A' }}>Total if prescribed:</span>
            <span>
              <span style={{ textDecoration: 'line-through', color: '#4B5563', marginRight: '6px' }}>{plan.wasTotal}</span>
              <span style={{ fontWeight: 800, fontSize: '17px', color: '#0F172A' }}>{plan.total}</span>
            </span>
          </div>
        </div>

        <p style={{ fontSize: '13px', color: '#0F172A', margin: '14px 0 10px' }}>
          You are saving <strong>{plan.savings}</strong> vs monthly with your exclusive plan
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '10px 14px',
            borderRadius: '8px',
            background: '#225A8E',
            color: '#ffffff',
            fontSize: '13px',
            fontWeight: 800,
            marginBottom: '10px'
          }}
        >
          <Tag size={14} />
          <span>CODE APPLIED: 80OFF</span>
        </div>

        <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#0F172A', marginBottom: '12px' }}>
          Only 37 discounts left. Yours is reserved for 8:44 minutes
        </div>

        <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', gap: '4px', fontSize: '12.5px', color: '#111827', marginBottom: '10px' }}>
          <span>&#10003; Same Price. All Dosage Levels.</span>
          <span>&#10003; Prescriptions are reviewed within 48 hours</span>
          <span>&#10003; Unlimited online support, 7 days a week</span>
          <span>&#10003; Free next day shipping included</span>
        </div>

        <p style={{ fontSize: '11px', color: '#4B5563', margin: '0 0 12px' }}>
          After checkout, track your prescription and shipping status anytime in your Patient Portal.
        </p>

        <div
          style={{
            padding: '10px 14px',
            borderRadius: '8px',
            background: '#35C76A',
            color: '#052E16',
            marginBottom: '10px'
          }}
        >
          <div style={{ fontSize: '15px', fontWeight: 800 }}>$0 Due Today!</div>
          <div style={{ fontSize: '12px', fontWeight: 600 }}>Only charged if your prescription is approved.</div>
        </div>

        <div
          style={{
            padding: '8px 12px',
            borderRadius: '8px',
            background: '#ffffff',
            fontSize: '12px',
            fontWeight: 700,
            color: '#111827'
          }}
        >
          &#10003; HSA/FSA Eligible
        </div>
        <div style={{ fontSize: '10px', color: '#4B5563', marginTop: '6px' }}>Restrictions apply.</div>
      </div>

      {/* Payment Method Section */}
      <h2 style={{ fontSize: '20px', fontWeight: 800, textAlign: 'center', color: '#0F172A', margin: '28px 0 18px' }}>
        Select payment method
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
        {/* Card */}
        <div
          style={{
            border: paymentMethod === 'card' ? '1.5px solid #3B8E6D' : '1px solid #E5E7EB',
            borderRadius: '14px',
            padding: '16px',
            background: '#ffffff'
          }}
        >
          <button
            type="button"
            onClick={() => setPaymentMethod('card')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              width: '100%',
              background: 'transparent',
              border: 0,
              padding: 0,
              fontSize: '14.5px',
              fontWeight: 700,
              color: '#0F172A',
              cursor: 'pointer'
            }}
          >
            <CreditCard size={16} />
            <span>Card</span>
          </button>

          {paymentMethod === 'card' && (
            <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div>
                <div style={{ fontSize: '12px', color: '#374151', marginBottom: '4px' }}>Card number</div>
                <div className="rxs-input-wrap" style={{ height: '44px' }}>
                  <input type="tel" className="rxs-input" placeholder="1234 1234 1234 1234" />
                  <span style={{ padding: '2px 6px', background: '#1D4ED8', color: '#fff', fontSize: '10px', fontWeight: 800, borderRadius: '4px' }}>VISA</span>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <div style={{ fontSize: '12px', color: '#374151', marginBottom: '4px' }}>Expiration date</div>
                  <div className="rxs-input-wrap" style={{ height: '44px' }}>
                    <input type="tel" className="rxs-input" placeholder="MM / YY" />
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#374151', marginBottom: '4px' }}>Security code</div>
                  <div className="rxs-input-wrap" style={{ height: '44px' }}>
                    <input type="tel" className="rxs-input" placeholder="CVC" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Other BNPL / Wallet rows */}
        {[
          { id: 'afterpay', label: 'Afterpay', badge: '$', bg: '#22C55E', color: '#fff' },
          { id: 'klarna', label: 'Klarna', badge: 'K', bg: '#FBCFE8', color: '#111827' },
          { id: 'affirm', label: 'Affirm', badge: 'a', bg: '#E0E7FF', color: '#1E40AF' },
          { id: 'amazon', label: 'Amazon Pay', badge: 'pay', bg: '#FEF3C7', color: '#92400E' }
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setPaymentMethod(m.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              width: '100%',
              padding: '14px 16px',
              borderRadius: '12px',
              border: paymentMethod === m.id ? '1.5px solid #3B8E6D' : '1px solid #E5E7EB',
              background: '#F9FAFB',
              fontSize: '14px',
              fontWeight: 600,
              color: '#111827',
              cursor: 'pointer'
            }}
          >
            <span
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '4px',
                background: m.bg,
                color: m.color,
                fontSize: '10px',
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {m.badge}
            </span>
            <span>{m.label}</span>
          </button>
        ))}
      </div>

      {/* Purchase CTA */}
      <button
        type="button"
        onClick={() => setSubmitted(true)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          width: '100%',
          height: '50px',
          borderRadius: '8px',
          border: 'none',
          background: submitted ? '#17974c' : '#5E17EB',
          color: '#ffffff',
          fontSize: '14px',
          fontWeight: 800,
          letterSpacing: '0.04em',
          cursor: 'pointer'
        }}
      >
        <Lock size={14} />
        <span>{submitted ? 'ORDER SUBMITTED (DEMO)' : 'PURCHASE SECURELY'}</span>
      </button>

      <p style={{ fontSize: '10.5px', lineHeight: 1.45, color: '#6B7280', textAlign: 'center', margin: '16px 0 10px' }}>
        By making a purchase, you accept a Self Pay arrangement. Your subscription will automatically renew and your credit card will be charged the subscription fee. You can cancel or modify your plan at any time in your patient portal.
      </p>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', fontSize: '11px', color: '#6B7280', fontWeight: 600 }}>
        <Lock size={12} />
        <span>256-BIT TLS SECURITY</span>
      </div>
    </div>
  );
}
