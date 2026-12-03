import React from 'react';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0'));
const YEARS = Array.from({ length: 85 }, (_, i) => String(2007 - i));

export default function RxSaludableFrame4DOB({
  dobMonth,
  dobDay,
  dobYear,
  onChangeDob,
  onNext
}) {
  const isValid = Boolean(dobMonth && dobDay && dobYear);

  return (
    <div className="rxs-container">
      <h1 className="rxs-heading" style={{ marginBottom: '28px' }}>
        When were you born?
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '36px' }}>
        <div className="rxs-input-wrap">
          <select
            className="rxs-input"
            value={dobMonth}
            onChange={(e) => onChangeDob('dobMonth', e.target.value)}
            style={{ cursor: 'pointer' }}
          >
            {MONTHS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="rxs-input-wrap">
          <select
            className="rxs-input"
            value={dobDay}
            onChange={(e) => onChangeDob('dobDay', e.target.value)}
            style={{ cursor: 'pointer' }}
          >
            {DAYS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div className="rxs-input-wrap">
          <select
            className="rxs-input"
            value={dobYear}
            onChange={(e) => onChangeDob('dobYear', e.target.value)}
            style={{ cursor: 'pointer' }}
          >
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="button" className="rxs-btn" disabled={!isValid} onClick={onNext}>
        Continue
      </button>
    </div>
  );
}
