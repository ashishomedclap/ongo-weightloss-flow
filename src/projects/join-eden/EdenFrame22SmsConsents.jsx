import React from 'react';
import { Check } from 'lucide-react';
import healthGoalsImg from '../../assets/eden/health-goals-image.png';

function formatPhone(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 10);
  if (digits.length === 0) return '';
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function UsFlagIcon() {
  return (
    <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true" style={{ borderRadius: '2px', display: 'block' }}>
      <rect width="20" height="14" fill="#FFFFFF" />
      <rect y="0" width="20" height="1.1" fill="#B22234" />
      <rect y="2.15" width="20" height="1.1" fill="#B22234" />
      <rect y="4.3" width="20" height="1.1" fill="#B22234" />
      <rect y="6.45" width="20" height="1.1" fill="#B22234" />
      <rect y="8.6" width="20" height="1.1" fill="#B22234" />
      <rect y="10.75" width="20" height="1.1" fill="#B22234" />
      <rect y="12.9" width="20" height="1.1" fill="#B22234" />
      <rect width="8.5" height="7.5" fill="#3C3B6E" />
    </svg>
  );
}

export default function EdenFrame22SmsConsents({
  smsOrderUpdates,
  smsMarketing,
  phone,
  onToggleOrderUpdates,
  onToggleMarketing,
  onChangePhone,
  onNext
}) {
  const digits = (phone || '').replace(/\D/g, '');
  const isValid = digits.length === 10;

  return (
    <div
      style={{
        maxWidth: '520px',
        width: '100%',
        margin: '0 auto',
        padding: '20px 20px 0',
        display: 'flex',
        flexDirection: 'column',
        flex: 1
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '22px' }}>
        <div
          style={{
            width: '132px',
            height: '132px',
            borderRadius: '16px',
            overflow: 'hidden',
            marginBottom: '14px'
          }}
        >
          <img
            src={healthGoalsImg}
            alt="Stay in the loop"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
        <h1
          style={{
            fontSize: '28px',
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            color: '#1D1D1F',
            textAlign: 'center',
            margin: '0 0 8px'
          }}
        >
          Stay in the loop
        </h1>
        <p style={{ fontSize: '14px', color: '#1D1D1F', textAlign: 'center', margin: 0 }}>
          Get helpful reminders and updates
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginBottom: '20px' }}>
        <button
          type="button"
          onClick={() => onToggleOrderUpdates(!smsOrderUpdates)}
          style={{
            display: 'flex',
            width: '100%',
            alignItems: 'flex-start',
            gap: '12px',
            textAlign: 'left',
            background: 'transparent',
            border: 'none',
            padding: 0,
            cursor: 'pointer'
          }}
        >
          <span
            style={{
              marginTop: '2px',
              width: '20px',
              height: '20px',
              borderRadius: '6px',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: smsOrderUpdates ? '#1D1D1F' : '#FFFFFF',
              border: smsOrderUpdates ? '2px solid #1D1D1F' : '2px solid rgba(113, 113, 122, 0.35)',
              color: '#FFFFFF'
            }}
          >
            {smsOrderUpdates && <Check size={12} strokeWidth={3} />}
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1 }}>
            <span style={{ fontWeight: 700, fontSize: '16px', color: '#1D1D1F', lineHeight: 1.3 }}>
              Order, account, and care updates
            </span>
            <span style={{ fontSize: '12px', color: '#71717A', lineHeight: 1.35 }}>
              Get real-time alerts about your order status, shipping, billing, and secure messages from your provider or support team
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onToggleMarketing(!smsMarketing)}
          style={{
            display: 'flex',
            width: '100%',
            alignItems: 'flex-start',
            gap: '12px',
            textAlign: 'left',
            background: 'transparent',
            border: 'none',
            padding: 0,
            cursor: 'pointer'
          }}
        >
          <span
            style={{
              marginTop: '2px',
              width: '20px',
              height: '20px',
              borderRadius: '6px',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: smsMarketing ? '#1D1D1F' : '#FFFFFF',
              border: smsMarketing ? '2px solid #1D1D1F' : '2px solid rgba(113, 113, 122, 0.35)',
              color: '#FFFFFF'
            }}
          >
            {smsMarketing && <Check size={12} strokeWidth={3} />}
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1 }}>
            <span style={{ fontWeight: 700, fontSize: '16px', color: '#1D1D1F', lineHeight: 1.3 }}>
              Exclusive offers and news
            </span>
            <span style={{ fontSize: '12px', color: '#71717A', lineHeight: 1.35 }}>
              Be the first to know about new treatments, special promotions, and wellness tips
            </span>
          </div>
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
        <label htmlFor="eden-phone" style={{ fontWeight: 700, fontSize: '16px', color: '#1D1D1F' }}>
          Phone number
        </label>
        <div style={{ position: 'relative' }}>
          <div
            style={{
              position: 'absolute',
              left: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              pointerEvents: 'none'
            }}
          >
            <UsFlagIcon />
            <span style={{ fontSize: '15px', color: '#1D1D1F', lineHeight: 1 }}>+1</span>
          </div>
          <input
            id="eden-phone"
            type="tel"
            inputMode="tel"
            placeholder="(555) 123-4567"
            value={phone}
            onChange={(e) => onChangePhone(formatPhone(e.target.value))}
            style={{
              width: '100%',
              fontSize: '16px',
              lineHeight: '24px',
              padding: '12px 16px 12px 70px',
              borderRadius: '12px',
              border: '1.5px solid #E5E5E5',
              backgroundColor: '#F9F8F6',
              color: '#1D1D1F',
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />
        </div>
      </div>

      <p style={{ margin: 0, fontSize: '11px', color: '#71717A', lineHeight: 1.5 }}>
        By checking the boxes above, you agree to receive automated text messages from Eden at the phone number provided. Consent is not a condition of purchase. Msg &amp; data rates may apply. Reply STOP to cancel. Reply HELP for help. Message frequency varies.{' '}
        <span style={{ textDecoration: 'underline' }}>Privacy Policy</span>{' '}
        <span style={{ textDecoration: 'underline' }}>Terms of Service</span>.
      </p>

      <div style={{ marginTop: 'auto', paddingTop: '24px', paddingBottom: '20px' }}>
        <button
          type="button"
          disabled={!isValid}
          onClick={onNext}
          style={{
            width: '100%',
            padding: '16px',
            borderRadius: '24px',
            border: 'none',
            backgroundColor: '#1D1D1F',
            color: '#FFFFFF',
            fontSize: '16px',
            fontWeight: 500,
            lineHeight: '24px',
            cursor: isValid ? 'pointer' : 'not-allowed',
            opacity: isValid ? 1 : 0.5
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
