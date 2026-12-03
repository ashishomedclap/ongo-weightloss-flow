import React from 'react';

const US_STATES = [
  ['AL', 'Alabama'], ['AK', 'Alaska'], ['AZ', 'Arizona'], ['AR', 'Arkansas'],
  ['CA', 'California'], ['CO', 'Colorado'], ['CT', 'Connecticut'], ['DE', 'Delaware'],
  ['DC', 'District of Columbia'], ['FL', 'Florida'], ['GA', 'Georgia'], ['HI', 'Hawaii'],
  ['ID', 'Idaho'], ['IL', 'Illinois'], ['IN', 'Indiana'], ['IA', 'Iowa'],
  ['KS', 'Kansas'], ['KY', 'Kentucky'], ['LA', 'Louisiana'], ['ME', 'Maine'],
  ['MD', 'Maryland'], ['MA', 'Massachusetts'], ['MI', 'Michigan'], ['MN', 'Minnesota'],
  ['MS', 'Mississippi'], ['MO', 'Missouri'], ['MT', 'Montana'], ['NE', 'Nebraska'],
  ['NV', 'Nevada'], ['NH', 'New Hampshire'], ['NJ', 'New Jersey'], ['NM', 'New Mexico'],
  ['NY', 'New York'], ['NC', 'North Carolina'], ['ND', 'North Dakota'], ['OH', 'Ohio'],
  ['OK', 'Oklahoma'], ['OR', 'Oregon'], ['PA', 'Pennsylvania'], ['RI', 'Rhode Island'],
  ['SC', 'South Carolina'], ['SD', 'South Dakota'], ['TN', 'Tennessee'], ['TX', 'Texas'],
  ['UT', 'Utah'], ['VT', 'Vermont'], ['VA', 'Virginia'], ['WA', 'Washington'],
  ['WV', 'West Virginia'], ['WI', 'Wisconsin'], ['WY', 'Wyoming']
];

export default function ScienceFrame10Shipping({
  shipAddress1,
  shipAddress2,
  shipCity,
  shipState,
  shipPostalCode,
  onChangeField,
  onNext
}) {
  const isValid =
    shipAddress1.trim().length > 0 &&
    shipCity.trim().length > 0 &&
    shipState.length > 0 &&
    shipPostalCode.replace(/[^0-9]/g, '').length >= 5;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid && onNext) {
      onNext();
    }
  };

  return (
    <div className="sco-step">
      <h1 className="sco-heading">Where should we ship it?</h1>
      <p className="sco-sub">We&apos;ll send your medication discreetly to this address.</p>

      <form onSubmit={handleSubmit}>
        <div style={{ marginTop: '32px', position: 'relative' }}>
          <label className="sco-field" htmlFor="sco-shipAddress1">
            <span className="sco-field__label">Address</span>
            <input
              id="sco-shipAddress1"
              type="text"
              autoComplete="off"
              className="sco-field__input"
              placeholder="123 Main St"
              value={shipAddress1}
              onChange={(e) => onChangeField('shipAddress1', e.target.value)}
            />
          </label>
        </div>

        <div style={{ marginTop: '16px' }}>
          <label className="sco-field" htmlFor="sco-shipAddress2">
            <span className="sco-field__label">Address line 2</span>
            <input
              id="sco-shipAddress2"
              type="text"
              autoComplete="address-line2"
              className="sco-field__input"
              placeholder="Apt, Suite, Unit (optional)"
              value={shipAddress2}
              onChange={(e) => onChangeField('shipAddress2', e.target.value)}
            />
          </label>
        </div>

        <div style={{ marginTop: '16px' }}>
          <label className="sco-field" htmlFor="sco-shipCity">
            <span className="sco-field__label">City</span>
            <input
              id="sco-shipCity"
              type="text"
              autoComplete="address-level2"
              className="sco-field__input"
              placeholder="Sterling"
              value={shipCity}
              onChange={(e) => onChangeField('shipCity', e.target.value)}
            />
          </label>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
            marginTop: '16px'
          }}
        >
          <div>
            <label className="sco-field sco-field--select" htmlFor="sco-shipState">
              <span className="sco-field__label">State</span>
              <select
                id="sco-shipState"
                className="sco-field__input"
                value={shipState}
                onChange={(e) => onChangeField('shipState', e.target.value)}
              >
                <option value="">Select</option>
                {US_STATES.map(([code, name]) => (
                  <option key={code} value={code}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div>
            <label className="sco-field" htmlFor="sco-shipPostalCode">
              <span className="sco-field__label">Zip code</span>
              <input
                id="sco-shipPostalCode"
                type="tel"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={10}
                className="sco-field__input"
                placeholder="20164"
                value={shipPostalCode}
                onChange={(e) => onChangeField('shipPostalCode', e.target.value.replace(/[^0-9-]/g, ''))}
              />
            </label>
          </div>
        </div>

        <div className="sco-trustrow" style={{ marginTop: '24px' }}>
          <span>Free Overnight Shipping</span>
          <span>No hidden fees</span>
          <span>Cancel anytime</span>
        </div>

        <div style={{ marginTop: '32px' }}>
          <button
            type="submit"
            className={`sco-btn${!isValid ? ' sco-btn--disabled' : ''}`}
            disabled={!isValid}
          >
            Continue to payment <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </form>
    </div>
  );
}
