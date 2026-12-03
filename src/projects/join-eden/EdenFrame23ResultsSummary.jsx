import React from 'react';
import { BadgeCheck, ClipboardCheck, ShieldCheck, Stethoscope } from 'lucide-react';
import heroImg from '../../assets/eden/result_summary_hero.png';
import edenBoxImg from '../../assets/eden/result_summary_eden_box.png';
import pharmacyImg from '../../assets/eden/results_summary_eden_pharmacy.jpg';
import legitscriptBadge from '../../assets/eden/legitscript-badge.png';
import pcabBadge from '../../assets/eden/pcab-badge.png';
import achcBadge from '../../assets/eden/achc-badge.png';
import nabpBadge from '../../assets/eden/nabp-badge.png';

const PANEL_GRADIENT = 'linear-gradient(180deg, rgba(250, 247, 245, 0.5) 0%, rgba(226, 209, 195, 0.5) 100%)';
const TAGLINE_GRADIENT = 'linear-gradient(90deg, #595ae4 0%, #b57495 50%, #e88164 100%)';

const TIMELINE_LABELS = {
  '1-3-months': '1-3 months',
  '3-6-months': '6 months',
  'provider-guidance': 'Provider guided'
};

export default function EdenFrame23ResultsSummary({
  weightLbs,
  goalWeight,
  goalTimeframe,
  onNext
}) {
  const startWt = parseFloat(weightLbs) || 300;
  const goalWt = parseFloat(goalWeight) || 100;
  const targetLoss = Math.max(0, startWt - goalWt);
  const timelineText = TIMELINE_LABELS[goalTimeframe] || '6 months';

  return (
    <div
      style={{
        maxWidth: '520px',
        width: '100%',
        margin: '0 auto',
        padding: '20px 20px 28px',
        display: 'flex',
        flexDirection: 'column',
        gap: '34px',
        flex: 1
      }}
    >
      {/* Section 1: Goals & Summary */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: '16px', color: '#1D1D1F' }}>
            Your results are in!
          </p>
          <h1
            style={{
              margin: 0,
              fontWeight: 700,
              fontSize: '30px',
              lineHeight: '38px',
              letterSpacing: '-0.6px',
              color: '#1D1D1F'
            }}
          >
            Let&apos;s review your goals, plan and next steps
          </h1>
        </div>

        <div
          style={{
            borderRadius: '24px',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'stretch',
            boxShadow: '1.14px 2.28px 6.85px 0px rgba(0, 0, 0, 0.05)'
          }}
        >
          <div style={{ position: 'relative', width: '44%', minHeight: '320px', flexShrink: 0 }}>
            <img
              src={heroImg}
              alt="Results summary"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div
            style={{
              flex: 1,
              minHeight: '320px',
              padding: '24px 16px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '14px',
              backgroundImage: PANEL_GRADIENT
            }}
          >
            <div>
              <p style={{ margin: 0, fontSize: '13px', color: '#71717A' }}>Starting weight</p>
              <p style={{ margin: 0, fontWeight: 700, fontSize: '28px', color: '#1D1D1F' }}>{startWt} lbs</p>
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '13px', color: '#71717A' }}>Goal weight</p>
              <p style={{ margin: 0, fontWeight: 700, fontSize: '28px', color: '#1D1D1F' }}>{goalWt} lbs</p>
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '13px', color: '#71717A' }}>Weight loss target</p>
              <p style={{ margin: 0, fontWeight: 700, fontSize: '28px', color: '#1D1D1F' }}>{targetLoss} lbs</p>
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '13px', color: '#71717A' }}>Your timeline</p>
              <p style={{ margin: 0, fontWeight: 700, fontSize: '28px', color: '#1D1D1F' }}>{timelineText}</p>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', margin: '6px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#1D1D1F' }}>
            <BadgeCheck size={16} />
            <span>
              <strong>Care priority:</strong> Personalized dosing
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#1D1D1F' }}>
            <Stethoscope size={16} />
            <span>
              <strong>Plan status:</strong> Pending clinician review
            </span>
          </div>
        </div>

        <p style={{ margin: 0, textAlign: 'center', fontWeight: 600, fontSize: '18px', fontStyle: 'italic' }}>
          <span
            style={{
              backgroundImage: TAGLINE_GRADIENT,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent'
            }}
          >
            You&apos;ve got this. We&apos;ve got you.
          </span>
        </p>
      </div>

      {/* Section 2: Transparent pricing */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: '16px', color: '#1D1D1F' }}>
            Transparent pricing
          </p>
          <h2
            style={{
              margin: 0,
              fontWeight: 700,
              fontSize: '30px',
              lineHeight: '38px',
              letterSpacing: '-0.6px',
              color: '#1D1D1F'
            }}
          >
            A plan that stays true
          </h2>
        </div>

        <div
          style={{
            borderRadius: '32px',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'stretch',
            backgroundImage: PANEL_GRADIENT,
            boxShadow: '1.14px 2.28px 6.85px 0px rgba(0, 0, 0, 0.05)'
          }}
        >
          <div
            style={{
              flex: 1,
              minHeight: '310px',
              padding: '24px 18px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '22px'
            }}
          >
            <div>
              <p style={{ margin: '0 0 4px', fontSize: '13.5px', color: '#86868b' }}>No insurance needed</p>
              <p style={{ margin: 0, fontWeight: 700, fontSize: '20px', lineHeight: 1.2, color: '#1D1D1F' }}>
                Start without delays
              </p>
            </div>
            <div>
              <p style={{ margin: '0 0 4px', fontSize: '13.5px', color: '#86868b' }}>Same price every dose</p>
              <p style={{ margin: 0, fontWeight: 700, fontSize: '20px', lineHeight: 1.2, color: '#1D1D1F' }}>
                Dose changes, price doesn&apos;t
              </p>
            </div>
            <div>
              <p style={{ margin: '0 0 4px', fontSize: '13.5px', color: '#86868b' }}>Free expedited shipping</p>
              <p style={{ margin: 0, fontWeight: 700, fontSize: '20px', lineHeight: 1.2, color: '#1D1D1F' }}>
                Delivered right to your door
              </p>
            </div>
          </div>
          <div style={{ position: 'relative', width: '38%', minHeight: '310px', flexShrink: 0 }}>
            <img
              src={edenBoxImg}
              alt="Eden medication box"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
        </div>
      </div>

      {/* Section 3: Authentic Eden Medication */}
      <div
        style={{
          position: 'relative',
          borderRadius: '24px',
          overflow: 'hidden',
          minHeight: '460px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '24px 18px 18px',
          boxShadow: '1.14px 2.28px 6.85px 0px rgba(0, 0, 0, 0.05)'
        }}
      >
        <img
          src={pharmacyImg}
          alt="Eden Pharmacy"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0
          }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p style={{ margin: '0 0 6px', fontSize: '14px', fontWeight: 600, color: '#1D1D1F' }}>
            Authentic Eden Medication
          </p>
          <h2 style={{ margin: 0, fontSize: '26px', fontWeight: 700, lineHeight: 1.2, color: '#1D1D1F' }}>
            How it&apos;s made and delivered matters
          </h2>
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            borderRadius: '20px',
            backgroundColor: 'rgba(245, 243, 239, 0.9)',
            backdropFilter: 'blur(8px)',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '13px', color: '#1D1D1F' }}>
            <Stethoscope size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>Every partner pharmacy is U.S.-based and licensed by its State Board of Pharmacy.</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '13px', color: '#1D1D1F' }}>
            <ShieldCheck size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>Batch-tested quality, reviewed through Eden&apos;s strict compliance program</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '13px', color: '#1D1D1F' }}>
            <ClipboardCheck size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>One connected care experience, from plan to delivery</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-around',
              gap: '12px',
              paddingTop: '8px'
            }}
          >
            <img src={legitscriptBadge} alt="LegitScript Certified" style={{ height: '30px', objectFit: 'contain' }} />
            <img src={pcabBadge} alt="PCAB Accredited" style={{ height: '24px', objectFit: 'contain' }} />
            <img src={achcBadge} alt="ACHC Accredited" style={{ height: '30px', objectFit: 'contain' }} />
            <img src={nabpBadge} alt="NABP Accredited" style={{ height: '30px', objectFit: 'contain' }} />
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <div style={{ paddingTop: '6px' }}>
        <button
          type="button"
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
            cursor: 'pointer'
          }}
        >
          Continue plan review
        </button>
      </div>
    </div>
  );
}
