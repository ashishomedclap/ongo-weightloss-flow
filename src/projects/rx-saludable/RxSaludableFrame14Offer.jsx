import React from 'react';
import { TrendingUp, FileEdit, PhoneCall, Truck, Syringe, MessageSquare, Zap, Banknote, Check } from 'lucide-react';
import semaVialsImg from '../../assets/rx-saludable/sema-3vials.webp';
import tirzVialsImg from '../../assets/rx-saludable/tirz-3vials.webp';
import visaSvg from '../../assets/rx-saludable/rsvisa.svg';
import mcSvg from '../../assets/rx-saludable/rsmc.svg';
import amexSvg from '../../assets/rx-saludable/rsamex.svg';
import discSvg from '../../assets/rx-saludable/rsdisc.svg';

const TREATMENTS = [
  {
    id: 'semaglutide',
    name: 'Semaglutide',
    subtitle: 'Proven, effective, more affordable.',
    tag: 'More Affordable',
    tagColor: '#17974c',
    count: '6,331 patients chose this today',
    img: semaVialsImg
  },
  {
    id: 'tirzepatide',
    name: 'Tirzepatide',
    subtitle: 'Faster results, dual-action, but more expensive.',
    tag: 'Fastest Results',
    tagColor: '#1d4ed8',
    count: '9,799 patients chose this today',
    img: tirzVialsImg
  }
];

const PLANS_BY_DRUG = {
  semaglutide: [
    {
      id: 'monthly',
      name: 'Monthly Plan',
      bullets: ['Billed monthly', 'Ships every month', 'Free shipping'],
      desc: 'The new you, delivered to your door monthly',
      supply: '4 Week Supply',
      savings: 'You are saving $200',
      ctaTop: 'Select Plan · $299/month',
      ctaSub: 'PAY ONLY $99 LIMITED OFFER',
      installments: false,
      borderColor: '#e5e7eb'
    },
    {
      id: '3-month',
      name: '3-Month Plan',
      badge: 'Most Popular',
      badgeBg: '#dcfce7',
      badgeColor: '#15803d',
      bullets: ['Ships every 3 months', 'Free shipping'],
      desc: 'Receive your 3 month supply in a single shipment!',
      supply: '12 Week Supply',
      savings: 'You are saving $440',
      ctaTop: 'Select Plan · $152/mo',
      installments: true,
      borderColor: '#17974c'
    },
    {
      id: '6-month',
      name: '6-Month Plan',
      bullets: ['Ships every 3 months', 'Free shipping'],
      desc: 'Your ultimate plan for staying consistent',
      supply: '24 Week Supply',
      savings: 'You are saving $900',
      ctaTop: 'Select Plan · $149/mo',
      installments: true,
      borderColor: '#e5e7eb'
    },
    {
      id: '12-month',
      name: '12-Month Plan',
      badge: 'Best Deal',
      badgeBg: '#e0f2fe',
      badgeColor: '#0369a1',
      bullets: ['Ships every 3 months', 'Free shipping'],
      desc: 'Commit to a year of progress and save on your new self',
      supply: '48 Week Supply',
      savings: 'You are saving $1,960',
      ctaTop: 'Select Plan · $135/mo',
      installments: true,
      borderColor: '#0ea5e9'
    }
  ],
  tirzepatide: [
    {
      id: 'monthly',
      name: 'Monthly Plan',
      bullets: ['Billed monthly', 'Ships every month', 'Free shipping'],
      desc: 'The new you, delivered to your door monthly',
      supply: '4 Week Supply',
      savings: 'You are saving $200',
      ctaTop: 'Select Plan · $399/month',
      ctaSub: 'PAY ONLY $199 LIMITED OFFER',
      installments: false,
      borderColor: '#e5e7eb'
    },
    {
      id: '3-month',
      name: '3-Month Plan',
      badge: 'Most Popular',
      badgeBg: '#dcfce7',
      badgeColor: '#15803d',
      bullets: ['Ships every 3 months', 'Free shipping'],
      desc: 'Receive your 3 month supply in a single shipment!',
      supply: '12 Week Supply',
      savings: 'You are saving $540',
      ctaTop: 'Select Plan · $249/mo',
      installments: true,
      borderColor: '#17974c'
    },
    {
      id: '6-month',
      name: '6-Month Plan',
      bullets: ['Ships every 3 months', 'Free shipping'],
      desc: 'Your ultimate plan for staying consistent',
      supply: '24 Week Supply',
      savings: 'You are saving $1,080',
      ctaTop: 'Select Plan · $229/mo',
      installments: true,
      borderColor: '#e5e7eb'
    },
    {
      id: '12-month',
      name: '12-Month Plan',
      badge: 'Best Deal',
      badgeBg: '#e0f2fe',
      badgeColor: '#0369a1',
      bullets: ['Ships every 3 months', 'Free shipping'],
      desc: 'Commit to a year of progress and save on your new self',
      supply: '48 Week Supply',
      savings: 'You are saving $2,280',
      ctaTop: 'Select Plan · $199/mo',
      installments: true,
      borderColor: '#0ea5e9'
    }
  ]
};

export default function RxSaludableFrame14Offer({
  showPlans = false,
  selectedDrug = '',
  onSelectDrug,
  onSelectPlan
}) {
  const activeDrug = selectedDrug || 'semaglutide';
  const plans = PLANS_BY_DRUG[activeDrug] || PLANS_BY_DRUG.semaglutide;

  return (
    <div className="rxs-container" style={{ maxWidth: '580px' }}>
      {/* Promo Banners */}
      <div
        style={{
          padding: '10px 16px',
          borderRadius: '10px',
          background: '#FEFCE8',
          border: '1px dashed #FDE047',
          textAlign: 'center',
          fontSize: '13.5px',
          fontWeight: 700,
          color: '#111827',
          marginBottom: '10px'
        }}
      >
        &#127881; First shipment $80 OFF
      </div>

      <div
        style={{
          padding: '12px 16px',
          borderRadius: '10px',
          background: '#EBF3FE',
          textAlign: 'center',
          fontSize: '13px',
          color: '#111827',
          marginBottom: '22px'
        }}
      >
        <div style={{ fontWeight: 700 }}>Only 38 discounts left.</div>
        <div>
          Yours is reserved for <span style={{ color: '#2563EB', fontWeight: 800 }}>9:55</span> min
        </div>
      </div>

      <h1
        style={{
          fontSize: '21px',
          fontWeight: 900,
          textAlign: 'center',
          textDecoration: 'underline',
          textUnderlineOffset: '4px',
          color: '#0F172A',
          margin: '0 0 6px'
        }}
      >
        Same Price. All Dosage Levels.
      </h1>
      <p style={{ fontSize: '14.5px', textAlign: 'center', color: '#4B5563', margin: '0 0 24px' }}>
        No Hidden Fees. Everything Included.
      </p>

      {/* Step 1: Select Treatment */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
        <span
          style={{
            padding: '4px 10px',
            borderRadius: '9999px',
            background: '#0F172A',
            color: '#ffffff',
            fontSize: '12px',
            fontWeight: 700
          }}
        >
          Step 1
        </span>
        <span style={{ fontSize: '17px', fontWeight: 700, color: '#0F172A' }}>Select Treatment</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
        {TREATMENTS.map((t) => {
          const isSelected = selectedDrug === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onSelectDrug(t.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                width: '100%',
                padding: '14px 16px',
                borderRadius: '14px',
                border: isSelected ? '2px solid #0F172A' : '1px solid #D1D5DB',
                background: '#ffffff',
                textAlign: 'left',
                cursor: 'pointer'
              }}
            >
              <img
                src={t.img}
                alt={t.name}
                style={{ width: '74px', height: '74px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0 }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '17px', fontWeight: 800, color: '#0F172A' }}>{t.name}</div>
                <div style={{ fontSize: '12.5px', color: '#4B5563', marginTop: '2px' }}>{t.subtitle}</div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    color: t.tagColor,
                    marginTop: '6px'
                  }}
                >
                  {t.id === 'semaglutide' ? <Banknote size={14} /> : <Zap size={14} />}
                  <span>{t.tag}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', fontWeight: 600, color: '#374151', marginTop: '4px' }}>
                  <span style={{ width: '7px', height: '7px', borderRadius: '9999px', background: '#22C55E', display: 'inline-block' }} />
                  <span>{t.count}</span>
                </div>
              </div>

              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '9999px',
                  border: isSelected ? 'none' : '1.5px solid #9CA3AF',
                  background: isSelected ? '#0F172A' : '#ffffff',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                {isSelected && <Check size={14} strokeWidth={3} />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Step 2: Select Your Plan (Step 15 state) */}
      {showPlans && (
        <div style={{ marginBottom: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span
              style={{
                padding: '4px 10px',
                borderRadius: '9999px',
                background: '#0F172A',
                color: '#ffffff',
                fontSize: '12px',
                fontWeight: 700
              }}
            >
              Step 2
            </span>
            <span style={{ fontSize: '17px', fontWeight: 700, color: '#0F172A' }}>Select Your Plan</span>
          </div>
          <p style={{ fontSize: '12.5px', color: '#4B5563', margin: '0 0 14px' }}>
            Lock in your savings without a big upfront payment&mdash;use free financing or pay in full with your card.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {plans.map((p) => (
              <div
                key={p.id}
                style={{
                  border: `1.5px solid ${p.borderColor}`,
                  borderRadius: '14px',
                  padding: '16px',
                  background: '#ffffff'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <span style={{ fontSize: '17px', fontWeight: 800, color: '#0F172A' }}>{p.name}</span>
                  {p.badge && (
                    <span
                      style={{
                        padding: '3px 10px',
                        borderRadius: '9999px',
                        background: p.badgeBg,
                        color: p.badgeColor,
                        fontSize: '11.5px',
                        fontWeight: 700
                      }}
                    >
                      {p.badge}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', fontSize: '12px', color: '#6B7280', marginBottom: '8px' }}>
                  {p.bullets.map((b) => (
                    <span key={b}>&#10003; {b}</span>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12.5px', color: '#4B5563', marginBottom: '12px' }}>
                  <span>{p.desc}</span>
                  <span style={{ fontWeight: 700, color: '#0F172A', whiteSpace: 'nowrap', marginLeft: '8px' }}>
                    {p.supply}
                  </span>
                </div>

                {p.installments && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <div>
                      <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#0F172A' }}>Easy 0% Installments</div>
                      <div style={{ fontSize: '11.5px', color: '#6B7280' }}>Spread payments over time.*</div>
                    </div>
                    <div style={{ display: 'flex', gap: '4px', fontSize: '11px', fontWeight: 800 }}>
                      <span style={{ padding: '2px 6px', borderRadius: '4px', background: '#FBCFE8' }}>K</span>
                      <span style={{ padding: '2px 6px', borderRadius: '4px', background: '#A7F3D0' }}>ap</span>
                      <span style={{ padding: '2px 6px', borderRadius: '4px', background: '#E0E7FF' }}>a</span>
                    </div>
                  </div>
                )}

                <div
                  style={{
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px dashed #86EFAC',
                    background: '#F0FDF4',
                    textAlign: 'center',
                    fontSize: '13px',
                    fontWeight: 700,
                    color: '#15803D',
                    marginBottom: '10px'
                  }}
                >
                  {p.savings}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(p.id)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#C3D3CA',
                    color: '#0F172A',
                    cursor: 'pointer',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: '15px', fontWeight: 800 }}>{p.ctaTop}</div>
                  {p.ctaSub && (
                    <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#374151', marginTop: '2px' }}>
                      {p.ctaSub}
                    </div>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Trust & Info Sections */}
      <div style={{ textAlign: 'center', fontSize: '12.5px', fontWeight: 700, color: '#111827', marginBottom: '12px' }}>
        Excellent 4.8 <span style={{ color: '#17974c' }}>&#9733;&#9733;&#9733;&#9733;&#9733;</span> 50,000+ happy customers
      </div>
      <div style={{ textAlign: 'center', fontSize: '11px', color: '#4B5563', marginBottom: '24px' }}>
        <div>As seen on</div>
        <div style={{ fontSize: '15px', fontWeight: 800, color: '#111827', marginTop: '2px' }}>
          Forbes <span style={{ fontWeight: 400, fontSize: '12px', letterSpacing: '0.08em' }}>HEALTH</span>
        </div>
      </div>

      <h3 style={{ fontSize: '15px', fontWeight: 800, margin: '0 0 12px' }}>All Plans Include</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', color: '#374151', marginBottom: '22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><TrendingUp size={16} /> Free Dosage Increases</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><FileEdit size={16} /> Treatment changes at anytime!</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><PhoneCall size={16} /> Unlimited Medical Support</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Truck size={16} /> Free Expedited Shipping</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Syringe size={16} /> Home Injection Kit Included</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><MessageSquare size={16} /> Online Customer Support, 7 Days a Week</div>
      </div>

      <h3 style={{ fontSize: '15px', fontWeight: 800, margin: '0 0 8px' }}>How It Works</h3>
      <p style={{ fontSize: '13.5px', lineHeight: 1.5, color: '#4B5563', margin: '0 0 22px' }}>
        Each month includes one shot per week, for a total of four shots. Your provider will start you on a low dose and gradually increase it to your ideal level, helping you lose weight safely and effectively.
      </p>

      <h3 style={{ fontSize: '14.5px', fontWeight: 800, margin: '0 0 10px' }}>All major credit cards accepted</h3>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
        <img src={visaSvg} alt="Visa" height="22" />
        <img src={mcSvg} alt="Mastercard" height="22" />
        <img src={amexSvg} alt="Amex" height="22" />
        <img src={discSvg} alt="Discover" height="22" />
      </div>
      <div style={{ fontSize: '12.5px', color: '#111827', fontWeight: 700, marginBottom: '18px' }}>
        &#10003; HSA/FSA Eligible
      </div>

      <h3 style={{ fontSize: '14.5px', fontWeight: 800, margin: '0 0 8px' }}>Buy Now, Pay Later</h3>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ padding: '4px 10px', borderRadius: '6px', background: '#B2FCE4', fontSize: '11.5px', fontWeight: 800 }}>afterpay</span>
        <span style={{ padding: '4px 10px', borderRadius: '6px', background: '#FBCFE8', fontSize: '11.5px', fontWeight: 800 }}>Klarna.</span>
        <span style={{ padding: '4px 10px', borderRadius: '6px', background: '#4F46E5', color: '#ffffff', fontSize: '11.5px', fontWeight: 800 }}>affirm</span>
      </div>
    </div>
  );
}
