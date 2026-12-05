import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, X, Sparkles, Pill, ShieldCheck, Truck } from 'lucide-react';

const BRAND_PRODUCTS = [
  {
    id: 'ongo',
    name: 'Ongo Weight Loss',
    accent: '#1F4F3D',
    semaglutide: 'Compounded Semaglutide (Bundled)',
    tirzepatide: 'Physician’s Choice / Compounded GLP-1',
    microdoseOrBranded: 'GLP-1 Dose Matching (from prior Rx)',
    samePriceAllDoses: false,
    dosagePolicy: 'Customized dose titration based on prior Rx & BMI',
    shipping: 'Included discreet home delivery',
    extras: 'Live physician video intro, ID upload, calendar slot booking',
    targetScreen: { project: 'ongo', key: '9' }
  },
  {
    id: 'join-fridays',
    name: 'Join Fridays',
    accent: '#363F33',
    semaglutide: 'Compounded Semaglutide (From $129/mo)',
    tirzepatide: 'Compounded Tirzepatide (From $179/mo)',
    microdoseOrBranded: 'GLP-1 Microdose Formulation (From $89/mo)',
    samePriceAllDoses: false,
    dosagePolicy: 'Standard & microdose cellular health protocols',
    shipping: 'Included with multi-month bundles',
    extras: 'Provider video match, weight/BMI projection graph',
    targetScreen: { project: 'join-fridays', frame: '8' }
  },
  {
    id: 'join-mochi',
    name: 'Join Mochi',
    accent: '#000045',
    semaglutide: 'Compounded Semaglutide Injectable',
    tirzepatide: 'FDA-Approved & Compounded Injectables',
    microdoseOrBranded: 'Brand-name + Insurance Prior Auth',
    samePriceAllDoses: false,
    dosagePolicy: 'Membership ($79/mo) + separate Rx or insurance copay',
    shipping: 'Cold-chain pharmacy shipping',
    extras: 'Insurance savings check (up to $389/yr), 24/7 care team',
    targetScreen: { project: 'join-mochi', frame: 'frame-28' }
  },
  {
    id: 'join-eden',
    name: 'Eden Health',
    accent: '#1D1D1F',
    semaglutide: 'Compounded Semaglutide ($99/mo)',
    tirzepatide: 'Compounded Tirzepatide ($129/mo)',
    microdoseOrBranded: 'Standard vs. Microdose Goal Option (Step 1)',
    samePriceAllDoses: true,
    dosagePolicy: 'Flat transparent pricing + off-label BMI & dose-reduction gates',
    shipping: 'Free expedited shipping + LegitScript/NABP/ACHC pharmacies',
    extras: '10% weight-loss warranty, deferred charge until 48h Rx review',
    targetScreen: { project: 'join-eden', frame: '25' }
  },
  {
    id: 'science-and-co',
    name: 'Science & Co',
    accent: '#0362fe',
    semaglutide: 'Compounded Semaglutide ($79–$99/mo)',
    tirzepatide: 'Compounded Tirzepatide ($109–$129/mo)',
    microdoseOrBranded: 'Start at Beginning vs. Match Current Dose (Step 8)',
    samePriceAllDoses: true,
    dosagePolicy: 'Same price for every dose — for life',
    shipping: 'Free 2-day / overnight shipping + injection kit',
    extras: 'Only charged if prescribed, Klarna & Affirm 0% installments',
    targetScreen: { project: 'science-and-co', frame: '9' }
  },
  {
    id: 'rx-saludable',
    name: 'RxSaludable',
    accent: '#17974c',
    semaglutide: 'Compounded Semaglutide ($99 intro / $135–$299/mo)',
    tirzepatide: 'Compounded Tirzepatide ($199 intro / $199–$399/mo)',
    microdoseOrBranded: 'Bilingual GLP-1 Care (English / Español)',
    samePriceAllDoses: true,
    dosagePolicy: 'Same Price. All Dosage Levels. Free dosage increases.',
    shipping: 'Free expedited / next-day shipping + home injection kit',
    extras: '$0 Due Today, $80 OFF promo, HSA/FSA eligible, Dr. Ozita bilingual care',
    targetScreen: { project: 'rx-saludable', frame: '15' }
  },
  {
    id: 'good-rx',
    name: 'GoodRx',
    accent: '#12110F',
    semaglutide: 'Wegovy® tablet & pen ($199/mo+)',
    tirzepatide: 'Zepbound® KwikPen® ($299/mo+)',
    microdoseOrBranded: '100% Brand-Name FDA-Approved Only (No Compounds) + Foundayo™',
    samePriceAllDoses: false,
    dosagePolicy: 'Dose-tiered manufacturer Rx pricing + $39/mo telehealth consult',
    shipping: '12-chain local pharmacy pickup or home delivery',
    extras: 'Wheel clinical review, 2-step Photo ID & Selfie check, GoodRx discounts',
    targetScreen: { project: 'good-rx', frame: '23' }
  }
];

export default function ProductComparisonPage({ onBackToWelcome, onLaunchFlow }) {
  const [filter, setFilter] = useState('all'); // 'all', 'same-price', 'microdose', 'brand-only'

  const filteredBrands = BRAND_PRODUCTS.filter((b) => {
    if (filter === 'same-price') return b.samePriceAllDoses;
    if (filter === 'microdose') return b.id === 'join-fridays' || b.id === 'join-eden' || b.id === 'science-and-co';
    if (filter === 'brand-only') return b.id === 'good-rx' || b.id === 'join-mochi';
    return true;
  });

  const handleOpenFlow = (target) => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.set('project', target.project);
      if (target.frame) params.set('frame', target.frame);
      if (target.key) params.set('screen', target.key);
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
            <Pill size={14} />
            <span>PRODUCT &amp; FORMULATION BENCHMARK</span>
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: 800, margin: '0 0 8px', letterSpacing: '-0.02em', color: '#12110F' }}>
            GLP-1 Product &amp; Formulation Comparison
          </h1>
          <p style={{ fontSize: '15px', color: '#4B4943', margin: 0, maxWidth: '740px', lineHeight: 1.5 }}>
            Compare medications, dosage titration policies, microdosing vs. brand-name options, pharmacy fulfillment, and clinical add-ons across Ongo and all 6 competitors.
          </p>

          {/* Filter Pills */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '20px' }}>
            {[
              { id: 'all', label: 'All Brands (7)' },
              { id: 'same-price', label: 'Same Price Every Dose (3)' },
              { id: 'microdose', label: 'Microdose / Custom Dose Matching (3)' },
              { id: 'brand-only', label: 'Brand-Name / Insurance Options (2)' }
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setFilter(pill.id)}
                style={{
                  padding: '8px 18px',
                  borderRadius: '9999px',
                  border: filter === pill.id ? '1px solid #12110F' : '1px solid #D8D5CC',
                  fontSize: '13px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  background: filter === pill.id ? '#12110F' : '#FFFFFF',
                  color: filter === pill.id ? '#FFFFFF' : '#4B4943',
                  transition: 'all 0.15s ease'
                }}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Matrix Table */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '18px',
            border: '1px solid #DCD9D0',
            boxShadow: '0 4px 18px rgba(18, 17, 15, 0.04)',
            overflowX: 'auto',
            marginBottom: '36px'
          }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#F8F6F0', borderBottom: '2px solid #12110F' }}>
                <th style={{ padding: '14px 16px', fontWeight: 800, color: '#12110F', minWidth: '170px' }}>
                  Product Dimension
                </th>
                {filteredBrands.map((b) => (
                  <th
                    key={b.id}
                    style={{
                      padding: '14px 16px',
                      fontWeight: 800,
                      color: b.accent,
                      background: b.id === 'good-rx' ? '#FEFCE8' : b.id === 'ongo' ? '#F0F9F2' : 'transparent',
                      minWidth: '175px'
                    }}
                  >
                    {b.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #ECEAE2' }}>
                <td style={{ padding: '14px 16px', fontWeight: 700 }}>Semaglutide Offering</td>
                {filteredBrands.map((b) => (
                  <td key={b.id} style={{ padding: '14px 16px', color: '#2F2E2A' }}>{b.semaglutide}</td>
                ))}
              </tr>
              <tr style={{ borderBottom: '1px solid #ECEAE2' }}>
                <td style={{ padding: '14px 16px', fontWeight: 700 }}>Tirzepatide Offering</td>
                {filteredBrands.map((b) => (
                  <td key={b.id} style={{ padding: '14px 16px', color: '#2F2E2A' }}>{b.tirzepatide}</td>
                ))}
              </tr>
              <tr style={{ borderBottom: '1px solid #ECEAE2' }}>
                <td style={{ padding: '14px 16px', fontWeight: 700 }}>Microdose / Branded / Special</td>
                {filteredBrands.map((b) => (
                  <td key={b.id} style={{ padding: '14px 16px', color: '#2F2E2A' }}>{b.microdoseOrBranded}</td>
                ))}
              </tr>
              <tr style={{ borderBottom: '1px solid #ECEAE2' }}>
                <td style={{ padding: '14px 16px', fontWeight: 700 }}>Same Price Every Dose?</td>
                {filteredBrands.map((b) => (
                  <td key={b.id} style={{ padding: '14px 16px' }}>
                    {b.samePriceAllDoses ? (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#15803D', fontWeight: 700 }}>
                        <Check size={15} /> Yes (Flat Dose)
                      </span>
                    ) : (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#5C5A53', fontWeight: 600 }}>
                        <X size={15} /> Tiered / Membership
                      </span>
                    )}
                  </td>
                ))}
              </tr>
              <tr style={{ borderBottom: '1px solid #ECEAE2' }}>
                <td style={{ padding: '14px 16px', fontWeight: 700 }}>Dosage Policy</td>
                {filteredBrands.map((b) => (
                  <td key={b.id} style={{ padding: '14px 16px', color: '#4B4943' }}>{b.dosagePolicy}</td>
                ))}
              </tr>
              <tr style={{ borderBottom: '1px solid #ECEAE2' }}>
                <td style={{ padding: '14px 16px', fontWeight: 700 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Truck size={14} /> Shipping &amp; Kit
                  </span>
                </td>
                {filteredBrands.map((b) => (
                  <td key={b.id} style={{ padding: '14px 16px', color: '#4B4943' }}>{b.shipping}</td>
                ))}
              </tr>
              <tr>
                <td style={{ padding: '14px 16px', fontWeight: 700 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <ShieldCheck size={14} /> Clinical Differentiators
                  </span>
                </td>
                {filteredBrands.map((b) => (
                  <td key={b.id} style={{ padding: '14px 16px', color: '#4B4943' }}>{b.extras}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Brand Product Quick-Launch Cards */}
        <h2 style={{ fontSize: '20px', fontWeight: 800, margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '8px', color: '#12110F' }}>
          <Sparkles size={18} color="#12110F" />
          <span>Jump Directly to Each Brand&apos;s Product Selection Step</span>
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '18px' }}>
          {filteredBrands.map((b) => (
            <div
              key={b.id}
              style={{
                background: '#FFFFFF',
                borderRadius: '18px',
                border: b.id === 'good-rx' ? '2px solid #12110F' : '1px solid #DCD9D0',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '14px',
                boxShadow: '0 2px 12px rgba(18, 17, 15, 0.04)'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ fontSize: '18px', fontWeight: 800, color: b.accent }}>{b.name}</span>
                  {b.samePriceAllDoses && (
                    <span style={{ fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '9999px', background: '#F9E547', color: '#12110F' }}>
                      Flat Dose Price
                    </span>
                  )}
                  {b.id === 'good-rx' && (
                    <span style={{ fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '9999px', background: '#F9E547', color: '#12110F' }}>
                      Brand-Name Only
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '13px', color: '#2F2E2A', marginBottom: '6px' }}>
                  <strong>Semaglutide:</strong> {b.semaglutide}
                </div>
                <div style={{ fontSize: '13px', color: '#2F2E2A', marginBottom: '6px' }}>
                  <strong>Tirzepatide:</strong> {b.tirzepatide}
                </div>
                <div style={{ fontSize: '12.5px', color: '#5C5A53' }}>{b.extras}</div>
              </div>

              <button
                type="button"
                onClick={() => handleOpenFlow(b.targetScreen)}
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
                <span>Inspect Product Step</span>
                <ArrowRight size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
