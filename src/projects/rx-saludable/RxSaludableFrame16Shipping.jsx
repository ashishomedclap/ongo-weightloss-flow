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

export default function RxSaludableFrame16Shipping({
  address1,
  address2,
  city,
  stateCode,
  zipCode,
  onChangeField,
  onNext
}) {
  const isValid =
    address1.trim().length > 0 &&
    city.trim().length > 0 &&
    stateCode.length > 0 &&
    zipCode.replace(/[^0-9]/g, '').length >= 5;

  return (
    <div className="rxs-container">
      <h1 className="rxs-heading">Shipping Address</h1>
      <p className="rxs-sub">If prescribed, we need your current home address on file.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '28px' }}>
        <div>
          <label className="rxs-input-label" htmlFor="rxs-addr1">Address Line 1</label>
          <div className="rxs-input-wrap">
            <input
              id="rxs-addr1"
              type="text"
              className="rxs-input"
              placeholder="Enter your address"
              value={address1}
              onChange={(e) => onChangeField('shipAddress1', e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="rxs-input-label" htmlFor="rxs-addr2">Address Line 2</label>
          <div className="rxs-input-wrap">
            <input
              id="rxs-addr2"
              type="text"
              className="rxs-input"
              placeholder="Address Line 2"
              value={address2}
              onChange={(e) => onChangeField('shipAddress2', e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div>
            <label className="rxs-input-label" htmlFor="rxs-city">City</label>
            <div className="rxs-input-wrap">
              <input
                id="rxs-city"
                type="text"
                className="rxs-input"
                placeholder="Enter your city"
                value={city}
                onChange={(e) => onChangeField('shipCity', e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="rxs-input-label" htmlFor="rxs-state">State</label>
            <div className="rxs-input-wrap">
              <select
                id="rxs-state"
                className="rxs-input"
                value={stateCode}
                onChange={(e) => onChangeField('shipState', e.target.value)}
                style={{ cursor: 'pointer' }}
              >
                <option value="">Select State</option>
                {US_STATES.map(([code, name]) => (
                  <option key={code} value={code}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div>
          <label className="rxs-input-label" htmlFor="rxs-zip">Zip Code</label>
          <div className="rxs-input-wrap">
            <input
              id="rxs-zip"
              type="tel"
              inputMode="numeric"
              maxLength={5}
              className="rxs-input"
              placeholder="Enter your code"
              value={zipCode}
              onChange={(e) => onChangeField('shipZip', e.target.value.replace(/[^0-9]/g, ''))}
            />
          </div>
        </div>
      </div>

      <button type="button" className="rxs-btn" disabled={!isValid} onClick={onNext}>
        Continue
      </button>
    </div>
  );
}
