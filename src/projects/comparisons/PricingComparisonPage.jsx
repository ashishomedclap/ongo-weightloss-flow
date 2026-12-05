import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, DollarSign, CreditCard } from 'lucide-react';

const PRICING_DATA = [
  {
    id: 'science-and-co',
    name: 'Science & Co',
    accent: '#0362fe',
    model: 'All-In (Same Price Every Dose)',
    chargeTiming: 'Only charged if prescribed',
    bnpl: 'Klarna, Affirm (0%)',
    hsaFsa: 'Not specified',
    semaglutide: {
      monthly: { mo: 99, total: 99, note: '$99 billed monthly' },
      '3-month': { mo: 89, total: 267, note: '$267 billed every 3 mo' },
      '6-month': { mo: 79, total: 474, note: '$474 billed every 6 mo' },
      '12-month': null
    },
    tirzepatide: {
      monthly: { mo: 129, total: 129, note: '$129 billed monthly' },
      '3-month': { mo: 115, total: 345, note: '$345 billed every 3 mo' },
      '6-month': { mo: 109, total: 654, note: '$654 billed every 6 mo' },
      '12-month': null
    },
    target: { project: 'science-and-co', frame: '9' }
  },
  {
    id: 'join-eden',
    name: 'Eden Health',
    accent: '#1D1D1F',
    model: 'All-In + 10% Weight-Loss Warranty',
    chargeTiming: 'Deferred until clinician approval (48h)',
    bnpl: 'Card / Apple Pay / Google Pay',
    hsaFsa: 'HSA/FSA eligible',
    semaglutide: {
      monthly: { mo: 99, total: 99, note: '$99/mo all-in' },
      '3-month': { mo: 99, total: 297, note: 'Monthly billing ($99/mo)' },
      '6-month': null,
      '12-month': null
    },
    tirzepatide: {
      monthly: { mo: 129, total: 129, note: '$129/mo all-in' },
      '3-month': { mo: 129, total: 387, note: 'Monthly billing ($129/mo)' },
      '6-month': null,
      '12-month': null
    },
    target: { project: 'join-eden', frame: '25' }
  },
  {
    id: 'rx-saludable',
    name: 'RxSaludable',
    accent: '#17974c',
    model: 'All-In + $80 OFF Promo',
    chargeTiming: '$0 Due Today (only charged if approved)',
    bnpl: 'Klarna, Affirm, Afterpay, Amazon Pay',
    hsaFsa: 'HSA/FSA eligible',
    semaglutide: {
      monthly: { mo: 99, total: 99, note: '$99 1st mo ($299/mo reg.)' },
      '3-month': { mo: 152, total: 457, note: '$457 billed every 3 mo (Save $440)' },
      '6-month': { mo: 149, total: 894, note: 'Save $900' },
      '12-month': { mo: 135, total: 1620, note: 'Save $1,960' }
    },
    tirzepatide: {
      monthly: { mo: 199, total: 199, note: '$199 1st mo ($399/mo reg.)' },
      '3-month': { mo: 249, total: 747, note: 'Save $540' },
      '6-month': { mo: 229, total: 1374, note: 'Save $1,080' },
      '12-month': { mo: 199, total: 2388, note: 'Save $2,280' }
    },
    target: { project: 'rx-saludable', frame: '15' }
  },
  {
    id: 'join-fridays',
    name: 'Join Fridays',
    accent: '#363F33',
    model: 'Bundled Medication + Coaching',
    chargeTiming: 'Charged at checkout',
    bnpl: 'Card / HSA / FSA',
    hsaFsa: 'HSA/FSA eligible',
    semaglutide: {
      monthly: { mo: 129, total: 129, note: 'From $129/mo (or $199/mo std)' },
      '3-month': { mo: 149, total: 447, note: '$149/mo multi-month (Save $150)' },
      '6-month': null,
      '12-month': null
    },
    tirzepatide: {
      monthly: { mo: 179, total: 179, note: 'From $179/mo' },
      '3-month': null,
      '6-month': null,
      '12-month': null
    },
    target: { project: 'join-fridays', frame: '9' }
  },
  {
    id: 'join-mochi',
    name: 'Join Mochi',
    accent: '#000045',
    model: 'Membership ($49–$79/mo) + Meds/Insurance',
    chargeTiming: 'Due today at checkout',
    bnpl: 'Card + Insurance prior auth',
    hsaFsa: 'Insurance / HSA',
    semaglutide: {
      monthly: { mo: 79, total: 39, note: '$39 due today ($40 off) + Rx' },
      '3-month': { mo: 69, total: 167, note: '$167 due today (membership) + Rx' },
      '6-month': { mo: 49, total: 548, note: '12-mo $49/mo membership + Rx' },
      '12-month': { mo: 49, total: 548, note: '$548 due today (Save $400) + Rx' }
    },
    tirzepatide: {
      monthly: { mo: 79, total: 39, note: '$39 due today + Tirzepatide Rx' },
      '3-month': { mo: 69, total: 167, note: '$167 due today + Tirzepatide Rx' },
      '6-month': null,
      '12-month': { mo: 49, total: 548, note: '$548 due today + Tirzepatide Rx' }
    },
    target: { project: 'join-mochi', frame: 'frame-28' }
  },
  {
    id: 'good-rx',
    name: 'GoodRx',
    accent: '#12110F',
    model: '$39/mo Consult + Separate Brand Rx',
    chargeTiming: '$39/mo due now + Rx paid at pharmacy',
    bnpl: 'Credit / Debit Card',
    hsaFsa: 'GoodRx is NOT insurance',
    semaglutide: {
      monthly: { mo: 238, total: 238, note: '$39/mo consult + $199/mo Wegovy®' },
      '3-month': null,
      '6-month': null,
      '12-month': null
    },
    tirzepatide: {
      monthly: { mo: 338, total: 338, note: '$39/mo consult + $299/mo Zepbound®' },
      '3-month': null,
      '6-month': null,
      '12-month': null
    },
    target: { project: 'good-rx', frame: '34' }
  },
  {
    id: 'ongo',
    name: 'Ongo Weight Loss',
    accent: '#1F4F3D',
    model: 'All-In Compounded GLP-1 Bundle',
    chargeTiming: 'Charged at checkout',
    bnpl: 'Stripe Card / Link',
    hsaFsa: 'HSA/FSA eligible',
    semaglutide: {
      monthly: { mo: 299, total: 299, note: '$299/mo all-in' },
      '3-month': { mo: 199, total: 597, note: 'Momentum 3-Mo ($597 total, Save $50/mo)' },
      '6-month': null,
      '12-month': null
    },
    tirzepatide: {
      monthly: { mo: 299, total: 299, note: "Physician's Choice bundled" },
      '3-month': { mo: 199, total: 597, note: '$597 for 3 months' },
      '6-month': null,
      '12-month': null
    },
    target: { project: 'ongo', screen: '9' }
  }
];

export default function PricingComparisonPage({ onBackToWelcome, onLaunchFlow }) {
  const [med, setMed] = useState('semaglutide');
  const [term, setTerm] = useState('monthly');

  const ranked = [...PRICING_DATA].sort((a, b) => {
    const pa = a[med]?.[term]?.mo ?? 9999;
    const pb = b[med]?.[term]?.mo ?? 9999;
    return pa - pb;
  });

  const handleOpenFlow = (target) => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.set('project', target.project);
      if (target.frame) params.set('frame', target.frame);
      if (target.screen) params.set('screen', target.screen);
      window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
    }
    onLaunchFlow(target.project);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#F8F6F0',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
        color: '#12110F',
        padding: '32px 20px 80px'
      }}
    >
      <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
        <button
          type="button"
          onClick={onBackToWelcome}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 16px',
            borderRadius: '9999px',
            border: '1px solid #D8D5CC',
            background: '#FFFFFF',
            color: '#12110F',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer',
            marginBottom: '22px'
          }}
        >
          <ArrowLeft size={15} />
          <span>Back to Study Hub</span>
        </button>

        {/* Header */}
        <div style={{ marginBottom: '28px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#FEFCE8',
              border: '1px solid #FDE047',
              color: '#12110F',
              padding: '5px 14px',
              borderRadius: '9999px',
              fontSize: '11.5px',
              fontWeight: 800,
              marginBottom: '12px'
            }}
          >
            <DollarSign size={14} />
            <span>PRICING &amp; CHECKOUT BENCHMARK</span>
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: 800, margin: '0 0 8px', letterSpacing: '-0.02em', color: '#12110F' }}>
            GLP-1 Pricing &amp; Payment Comparison
          </h1>
          <p style={{ fontSize: '15px', color: '#4B4943', margin: 0, maxWidth: '740px', lineHeight: 1.5 }}>
            Compare monthly vs. multi-month pricing, upfront charge timing, BNPL options, and all-in vs. consult + pharmacy models across all 7 flows.
          </p>

          {/* Controls */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginTop: '20px', alignItems: 'center' }}>
            <div style={{ display: 'inline-flex', background: '#FFFFFF', border: '1px solid #D8D5CC', borderRadius: '9999px', padding: '4px' }}>
              {[
                { id: 'semaglutide', label: 'Semaglutide' },
                { id: 'tirzepatide', label: 'Tirzepatide' }
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMed(m.id)}
                  style={{
                    padding: '7px 18px',
                    borderRadius: '9999px',
                    border: 'none',
                    fontSize: '13px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    background: med === m.id ? '#12110F' : 'transparent',
                    color: med === m.id ? '#FFFFFF' : '#4B4943'
                  }}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'inline-flex', background: '#FFFFFF', border: '1px solid #D8D5CC', borderRadius: '9999px', padding: '4px', flexWrap: 'wrap' }}>
              {[
                { id: 'monthly', label: 'Monthly' },
                { id: '3-month', label: '3-Month' },
                { id: '6-month', label: '6-Month' },
                { id: '12-month', label: '12-Month' }
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTerm(t.id)}
                  style={{
                    padding: '7px 16px',
                    borderRadius: '9999px',
                    border: 'none',
                    fontSize: '13px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    background: term === t.id ? '#F9E547' : 'transparent',
                    color: '#12110F'
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Ranked Cards for Active Filter */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '18px', marginBottom: '36px' }}>
          {ranked.map((b, idx) => {
            const tier = b[med]?.[term];
            return (
              <div
                key={b.id}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '18px',
                  border: idx === 0 && tier ? '2px solid #12110F' : '1px solid #DCD9D0',
                  padding: '22px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '14px',
                  boxShadow: '0 2px 12px rgba(18, 17, 15, 0.04)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '18px', fontWeight: 800, color: b.accent }}>{b.name}</span>
                    {idx === 0 && tier && (
                      <span style={{ fontSize: '11px', fontWeight: 800, padding: '3px 10px', borderRadius: '9999px', background: '#F9E547', color: '#12110F' }}>
                        Lowest /mo
                      </span>
                    )}
                  </div>

                  {tier ? (
                    <>
                      <div style={{ fontSize: '32px', fontWeight: 800, color: '#12110F', lineHeight: 1.1 }}>
                        ${tier.mo}
                        <span style={{ fontSize: '14px', fontWeight: 600, color: '#5C5A53' }}>/mo</span>
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#4B4943', marginTop: '4px', marginBottom: '12px' }}>
                        {tier.note}
                      </div>
                    </>
                  ) : (
                    <div style={{ fontSize: '14px', color: '#8F8C83', fontWeight: 600, padding: '14px 0' }}>
                      No {term} tier in captured flow
                    </div>
                  )}

                  <div style={{ borderTop: '1px solid #ECEAE2', paddingTop: '10px', fontSize: '12.5px', color: '#2F2E2A', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <div><strong>Model:</strong> {b.model}</div>
                    <div><strong>Billing:</strong> {b.chargeTiming}</div>
                    <div><strong>BNPL / Pay:</strong> {b.bnpl}</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenFlow(b.target)}
                  style={{
                    width: '100%',
                    height: '44px',
                    borderRadius: '9999px',
                    border: 'none',
                    background: '#12110F',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '13.5px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <span>Open Pricing Step</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            );
          })}
        </div>

        {/* Full Pricing Matrix */}
        <h2 style={{ fontSize: '20px', fontWeight: 800, margin: '0 0 14px', display: 'flex', alignItems: 'center', gap: '8px', color: '#12110F' }}>
          <CreditCard size={18} color="#12110F" />
          <span>Complete Multi-Term Pricing Table ({med === 'semaglutide' ? 'Semaglutide' : 'Tirzepatide'})</span>
        </h2>

        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '18px',
            border: '1px solid #DCD9D0',
            boxShadow: '0 4px 18px rgba(18, 17, 15, 0.04)',
            overflowX: 'auto'
          }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#F8F6F0', borderBottom: '2px solid #12110F' }}>
                <th style={{ padding: '14px 16px', fontWeight: 800 }}>Brand</th>
                <th style={{ padding: '14px 16px', fontWeight: 800 }}>Monthly</th>
                <th style={{ padding: '14px 16px', fontWeight: 800 }}>3-Month</th>
                <th style={{ padding: '14px 16px', fontWeight: 800 }}>6-Month</th>
                <th style={{ padding: '14px 16px', fontWeight: 800 }}>12-Month</th>
                <th style={{ padding: '14px 16px', fontWeight: 800 }}>Charge Timing</th>
                <th style={{ padding: '14px 16px', fontWeight: 800 }}>BNPL / Payment</th>
              </tr>
            </thead>
            <tbody>
              {PRICING_DATA.map((b) => {
                const d = b[med];
                const fmt = (t) => (t ? `$${t.mo}/mo ($${t.total})` : '—');
                return (
                  <tr key={b.id} style={{ borderBottom: '1px solid #ECEAE2', background: b.id === 'good-rx' ? '#FEFCE8' : 'transparent' }}>
                    <td style={{ padding: '14px 16px', fontWeight: 800, color: b.accent }}>{b.name}</td>
                    <td style={{ padding: '14px 16px' }}>{fmt(d.monthly)}</td>
                    <td style={{ padding: '14px 16px' }}>{fmt(d['3-month'])}</td>
                    <td style={{ padding: '14px 16px' }}>{fmt(d['6-month'])}</td>
                    <td style={{ padding: '14px 16px' }}>{fmt(d['12-month'])}</td>
                    <td style={{ padding: '14px 16px', color: '#4B4943' }}>{b.chargeTiming}</td>
                    <td style={{ padding: '14px 16px', color: '#4B4943' }}>{b.bnpl}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
