import React from 'react';

function formatUsPhone(raw) {
  const digits = raw.replace(/[^0-9]/g, '').slice(0, 10);
  if (digits.length === 0) return '';
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export default function RxSaludableFrame5Basics({
  phone,
  zipCode,
  onChangePhone,
  onChangeZip,
  onNext
}) {
  const isValid = phone.replace(/[^0-9]/g, '').length === 10 && zipCode.replace(/[^0-9]/g, '').length >= 5;

  return (
    <div className="rxs-container">
      <h1 className="rxs-heading">Basics</h1>
      <p className="rxs-sub">Please enter your mobile number and zip code.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '18px' }}>
        <div className="rxs-input-wrap">
          <input
            type="tel"
            inputMode="numeric"
            className="rxs-input"
            placeholder="(933) 837-3733"
            value={phone}
            onChange={(e) => onChangePhone(formatUsPhone(e.target.value))}
          />
        </div>

        <div className="rxs-input-wrap">
          <input
            type="tel"
            inputMode="numeric"
            maxLength={5}
            className="rxs-input"
            placeholder="90201"
            value={zipCode}
            onChange={(e) => onChangeZip(e.target.value.replace(/[^0-9]/g, ''))}
          />
        </div>
      </div>

      <p style={{ fontSize: '12.5px', lineHeight: 1.5, color: '#374151', margin: '0 0 28px' }}>
        By entering your phone number and checking the above box, you consent to RxSaludable calling or sending text messages to you for the purpose of verifying your phone number, ensuring patient safety, and for any other lawful purposes related to your RxSaludable account in use of our services. This includes cart/browser reminders, marketing promotions, order confirmations, shipment notifications, and messages from your provider. You must be 18 or older to opt in. Message and data rates may apply. Message frequency varies. Reply HELP for assistance or STOP to opt out.
      </p>

      <button type="button" className="rxs-btn" disabled={!isValid} onClick={onNext}>
        Next
      </button>
    </div>
  );
}
