import React, { useState } from 'react';
import fridaysLogoImg from '../assets/fridays/fridays-logo.png';
import OngoClockIcon from '../components/common/OngoClockIcon';
import MochiLogo from './join-mochi/MochiLogo';
import edenTileLogo from '../assets/eden/eden-logo.png';
import { EdenLogo } from './join-eden/EdenHeader';
import { ScienceLogo } from './science-and-co/ScienceHeader';
import { RxSaludableLogo } from './rx-saludable/RxSaludableHeader';
import goodrxLogo from '../assets/good-rx/goodrx-logo.svg';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Smartphone, 
  Scale, 
  BookOpenCheck, 
  ShieldCheck, 
  Zap, 
  Calendar, 
  CreditCard, 
  UserCheck, 
  ChevronRight, 
  Check 
} from 'lucide-react';

export default function StartScreen({ onSelectProject }) {
  const [filterCategory, setFilterCategory] = useState('all'); // 'all', 'ongo', 'competitors'

  // Handle direct screen jumps
  const handleLaunchOngoScreen = (screenKey) => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.set('project', 'ongo');
      params.set('screen', screenKey);
      window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
    }
    onSelectProject('ongo');
  };

  const handleLaunchOngoV2Screen = (screenKey) => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.set('project', 'ongo-v2');
      params.set('screen', screenKey);
      window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
    }
    onSelectProject('ongo-v2');
  };

  const handleLaunchOngoV3Screen = (screenKey) => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.set('project', 'ongo-v3');
      params.set('screen', screenKey);
      window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
    }
    onSelectProject('ongo-v3');
  };

  const handleLaunchFridaysFrame = (frameNum) => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.set('project', 'join-fridays');
      params.set('frame', String(frameNum));
      window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
    }
    onSelectProject('join-fridays');
  };

  const handleLaunchMochiFrame = (frameKey) => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.set('project', 'join-mochi');
      params.set('frame', frameKey);
      window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
    }
    onSelectProject('join-mochi');
  };

  const handleLaunchEdenFrame = (frameNum) => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.set('project', 'join-eden');
      params.set('frame', String(frameNum));
      window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
    }
    onSelectProject('join-eden');
  };

  const handleLaunchScienceFrame = (frameNum) => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.set('project', 'science-and-co');
      params.set('frame', String(frameNum));
      window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
    }
    onSelectProject('science-and-co');
  };

  const handleLaunchRxSaludableFrame = (frameNum) => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.set('project', 'rx-saludable');
      params.set('frame', String(frameNum));
      window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
    }
    onSelectProject('rx-saludable');
  };

  const handleLaunchGoodRxFrame = (frameNum) => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.set('project', 'good-rx');
      params.set('frame', String(frameNum));
      window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
    }
    onSelectProject('good-rx');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#F8F6F0',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
      color: '#12110F',
      padding: '40px 20px 80px'
    }}>
      <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
        
        {/* ========================================================= */}
        {/* HERO HEADER SECTION                                       */}
        {/* ========================================================= */}
        <header style={{ textAlign: 'center', marginBottom: '44px' }}>
          
          {/* Top Category Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '999px',
            background: '#FEFCE8',
            border: '1px solid #FDE047',
            color: '#12110F',
            fontSize: '12.5px',
            fontWeight: 800,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            marginBottom: '18px'
          }}>
            <Sparkles size={14} color="#12110F" />
            <span>Telehealth Flow Comparison & Clinical Study Portal</span>
          </div>

          {/* Main Title */}
          <h1 style={{
            fontSize: 'clamp(28px, 4vw, 42px)',
            fontWeight: 800,
            lineHeight: 1.15,
            color: '#12110F',
            margin: '0 0 16px',
            letterSpacing: '-0.03em'
          }}>
            Telehealth Intake & Competitor Study Hub
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: '16.5px',
            lineHeight: 1.55,
            color: '#4B5563',
            maxWidth: '680px',
            margin: '0 auto 28px'
          }}>
            Inspect, test, and benchmark the complete end-to-end clinical onboarding funnels, medical screening logic, and prescription checkout flows.
          </p>

          {/* Quick Metrics Bar */}
          <div style={{
            display: 'inline-grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: '12px',
            padding: '12px 20px',
            background: '#FFFFFF',
            borderRadius: '16px',
            border: '1px solid #DCD9D0',
            boxShadow: '0 2px 10px rgba(18, 17, 15, 0.04)',
            maxWidth: '720px',
            width: '100%',
            boxSizing: 'border-box'
          }}>
            <div style={{ padding: '6px 10px', textAlign: 'center' }}>
              <div style={{ fontSize: '20px', fontWeight: 800, color: '#1F4F3D' }}>2 Sections</div>
              <div style={{ fontSize: '12px', color: '#6B7280', fontWeight: 600 }}>Ongo & Competitors</div>
            </div>
            <div style={{ padding: '6px 10px', textAlign: 'center', borderLeft: '1px solid #F3F4F6' }}>
              <div style={{ fontSize: '20px', fontWeight: 800, color: '#2563EB' }}>9 Full Flows</div>
              <div style={{ fontSize: '12px', color: '#6B7280', fontWeight: 600 }}>V1–V3 & 6 Competitors</div>
            </div>
            <div style={{ padding: '6px 10px', textAlign: 'center', borderLeft: '1px solid #F3F4F6' }}>
              <div style={{ fontSize: '20px', fontWeight: 800, color: '#059669' }}>181 Screens</div>
              <div style={{ fontSize: '12px', color: '#6B7280', fontWeight: 600 }}>Interactive Coverage</div>
            </div>
            <div style={{ padding: '6px 10px', textAlign: 'center', borderLeft: '1px solid #F3F4F6' }}>
              <div style={{ fontSize: '20px', fontWeight: 800, color: '#D97706' }}>Autofill Demo</div>
              <div style={{ fontSize: '12px', color: '#6B7280', fontWeight: 600 }}>Automated 1-Click QA</div>
            </div>
          </div>

          {/* Filter Pills */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '24px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setFilterCategory('all')}
              style={{
                padding: '8px 18px',
                borderRadius: '9999px',
                fontSize: '13px',
                fontWeight: 700,
                border: filterCategory === 'all' ? '1px solid #12110F' : '1px solid #D8D5CC',
                cursor: 'pointer',
                background: filterCategory === 'all' ? '#12110F' : '#FFFFFF',
                color: filterCategory === 'all' ? '#FFFFFF' : '#4B4943',
                transition: 'all 0.15s ease'
              }}
            >
              All Projects (9)
            </button>
            <button
              type="button"
              onClick={() => setFilterCategory('ongo')}
              style={{
                padding: '8px 18px',
                borderRadius: '9999px',
                fontSize: '13px',
                fontWeight: 700,
                border: filterCategory === 'ongo' ? '1px solid #12110F' : '1px solid #D8D5CC',
                cursor: 'pointer',
                background: filterCategory === 'ongo' ? '#12110F' : '#FFFFFF',
                color: filterCategory === 'ongo' ? '#FFFFFF' : '#4B4943',
                transition: 'all 0.15s ease'
              }}
            >
              🌿 Ongo Weight Loss (3: V1, V2, V3)
            </button>
            <button
              type="button"
              onClick={() => setFilterCategory('competitors')}
              style={{
                padding: '8px 18px',
                borderRadius: '9999px',
                fontSize: '13px',
                fontWeight: 700,
                border: filterCategory === 'competitors' ? '1px solid #12110F' : '1px solid #D8D5CC',
                cursor: 'pointer',
                background: filterCategory === 'competitors' ? '#12110F' : '#FFFFFF',
                color: filterCategory === 'competitors' ? '#FFFFFF' : '#4B4943',
                transition: 'all 0.15s ease'
              }}
            >
              ⚖️ Competitors (6)
            </button>
            <button
              type="button"
              onClick={() => onSelectProject('compare-products')}
              style={{
                padding: '8px 18px',
                borderRadius: '9999px',
                fontSize: '13px',
                fontWeight: 700,
                border: '1.5px solid #12110F',
                cursor: 'pointer',
                background: '#F9E547',
                color: '#12110F',
                transition: 'all 0.15s ease'
              }}
            >
              💊 Compare Products
            </button>
            <button
              type="button"
              onClick={() => onSelectProject('compare-pricing')}
              style={{
                padding: '8px 18px',
                borderRadius: '9999px',
                fontSize: '13px',
                fontWeight: 700,
                border: '1.5px solid #12110F',
                cursor: 'pointer',
                background: '#F9E547',
                color: '#12110F',
                transition: 'all 0.15s ease'
              }}
            >
              💲 Compare Pricing
            </button>
          </div>
        </header>

        {/* ========================================================= */}
        {/* SECTION 1: ONGO WEIGHT LOSS                               */}
        {/* ========================================================= */}
        {(filterCategory === 'all' || filterCategory === 'ongo') && (
          <section style={{ marginBottom: '56px' }}>
            
            {/* Section Heading Banner */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              paddingBottom: '14px',
              borderBottom: '2px solid #DDF2DF',
              marginBottom: '24px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: '#1F4F3D',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF'
                }}>
                  <OngoClockIcon size={20} coralColor="#FF7B60" whiteColor="#FFFFFF" />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#111827', margin: 0, letterSpacing: '-0.02em' }}>
                      Ongo Weight Loss
                    </h2>
                    <span style={{
                      background: '#DDF2DF',
                      color: '#1F4F3D',
                      fontSize: '11px',
                      fontWeight: 800,
                      padding: '3px 8px',
                      borderRadius: '8px',
                      letterSpacing: '0.04em'
                    }}>
                      PRIMARY PROTOTYPE
                    </span>
                  </div>
                  <p style={{ fontSize: '13.5px', color: '#6B7280', margin: '2px 0 0' }}>
                    Proprietary clinical intake flow with 25 screens, physician match, and appointment calendar
                  </p>
                </div>
              </div>

              <div style={{ fontSize: '12.5px', color: '#1F4F3D', fontWeight: 700, background: '#F0F9F2', padding: '6px 12px', borderRadius: '8px' }}>
                3 Flows: V1 Baseline &bull; V2 Active Workspace &bull; V3 3-Screen Hub
              </div>
            </div>

            {/* Ongo Weight Loss Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
              
              {/* V1 Survey Card (Present) */}
              <div style={{
                background: '#FFFFFF',
                borderRadius: '24px',
                border: '2px solid #2F8968',
                boxShadow: '0 12px 32px rgba(31, 79, 61, 0.08)',
                padding: '32px',
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
              }}>
                
                {/* Active Live Indicator Badge */}
                <div style={{
                  position: 'absolute',
                  top: '20px',
                  right: '24px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#E8F5E9',
                  color: '#1B5E20',
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '11.5px',
                  fontWeight: 800,
                  letterSpacing: '0.04em'
                }}>
                  <span style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#2E7D32',
                    boxShadow: '0 0 0 3px rgba(46, 125, 50, 0.2)'
                  }} />
                  <span>V1 SURVEY • PRESENT</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', flexWrap: 'wrap' }}>
                  
                  {/* Left Icon Accent */}
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '18px',
                    background: '#1F4F3D',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 8px 16px rgba(31, 79, 61, 0.2)'
                  }}>
                    <OngoClockIcon size={34} coralColor="#FF7B60" whiteColor="#FFFFFF" />
                  </div>

                  {/* Right Content */}
                  <div style={{ flex: 1, minWidth: '280px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                      <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#111827', margin: 0 }}>
                        Ongo Weight Loss — V1 Survey
                      </h3>
                      <span style={{
                        background: '#1F4F3D',
                        color: '#FFF',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: '6px'
                      }}>
                        25 Screens
                      </span>
                    </div>

                    <p style={{ fontSize: '15px', color: '#4B5563', lineHeight: 1.55, margin: '0 0 16px', maxWidth: '820px' }}>
                      The active 25-screen clinical intake survey with patient registration, BMI eligibility, dynamic past GLP-1 branching, physician matching profile, compounded medication selection ($299/mo), Stripe-style checkout, detailed medical history, lifestyle routine, government photo ID verification, and live physician calendar booking.
                    </p>

                    {/* Key Feature Tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '22px' }}>
                      <span style={{ fontSize: '12px', background: '#F3F4F6', color: '#1F4F3D', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <CheckCircle2 size={13} color="#2F8968" />
                        25 Interactive Screens
                      </span>
                      <span style={{ fontSize: '12px', background: '#F3F4F6', color: '#1F4F3D', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Zap size={13} color="#2F8968" />
                        Autofill Demo QA
                      </span>
                      <span style={{ fontSize: '12px', background: '#F3F4F6', color: '#1F4F3D', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <UserCheck size={13} color="#2F8968" />
                        Physician Matching Video
                      </span>
                      <span style={{ fontSize: '12px', background: '#F3F4F6', color: '#1F4F3D', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <CreditCard size={13} color="#2F8968" />
                        Plan & Checkout ($299/mo)
                      </span>
                      <span style={{ fontSize: '12px', background: '#F3F4F6', color: '#1F4F3D', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Calendar size={13} color="#2F8968" />
                        Live Calendar Booking
                      </span>
                      <span style={{ fontSize: '12px', background: '#F3F4F6', color: '#1F4F3D', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Smartphone size={13} color="#2F8968" />
                        Desktop & Mobile Device Frame
                      </span>
                    </div>

                    {/* Flow Phase Breadcrumbs Bar */}
                    <div style={{
                      background: '#F9FAF9',
                      border: '1px solid #E5E7EB',
                      borderRadius: '14px',
                      padding: '14px 18px',
                      marginBottom: '24px'
                    }}>
                      <div style={{ fontSize: '12px', fontWeight: 800, color: '#374151', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '10px' }}>
                        V1 Survey 10-Phase Progression
                      </div>
                      <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '12px',
                        color: '#4B5563'
                      }}>
                        <span style={{ background: '#FFF', border: '1px solid #D1D5DB', padding: '3px 8px', borderRadius: '6px', fontWeight: 600 }}>1. Account</span>
                        <ChevronRight size={13} color="#9CA3AF" />
                        <span style={{ background: '#FFF', border: '1px solid #D1D5DB', padding: '3px 8px', borderRadius: '6px', fontWeight: 600 }}>2. Baseline & BMI</span>
                        <ChevronRight size={13} color="#9CA3AF" />
                        <span style={{ background: '#FFF', border: '1px solid #D1D5DB', padding: '3px 8px', borderRadius: '6px', fontWeight: 600 }}>3. GLP-1 History</span>
                        <ChevronRight size={13} color="#9CA3AF" />
                        <span style={{ background: '#FFF', border: '1px solid #D1D5DB', padding: '3px 8px', borderRadius: '6px', fontWeight: 600 }}>4. Eligibility</span>
                        <ChevronRight size={13} color="#9CA3AF" />
                        <span style={{ background: '#FFF', border: '1px solid #D1D5DB', padding: '3px 8px', borderRadius: '6px', fontWeight: 600 }}>5. Physician Match</span>
                        <ChevronRight size={13} color="#9CA3AF" />
                        <span style={{ background: '#FFF', border: '1px solid #D1D5DB', padding: '3px 8px', borderRadius: '6px', fontWeight: 600 }}>6. Plan & Payment</span>
                        <ChevronRight size={13} color="#9CA3AF" />
                        <span style={{ background: '#FFF', border: '1px solid #D1D5DB', padding: '3px 8px', borderRadius: '6px', fontWeight: 600 }}>7. Full Intake</span>
                        <ChevronRight size={13} color="#9CA3AF" />
                        <span style={{ background: '#FFF', border: '1px solid #D1D5DB', padding: '3px 8px', borderRadius: '6px', fontWeight: 600 }}>8. Routine</span>
                        <ChevronRight size={13} color="#9CA3AF" />
                        <span style={{ background: '#FFF', border: '1px solid #D1D5DB', padding: '3px 8px', borderRadius: '6px', fontWeight: 600 }}>9. Photo ID & Ship</span>
                        <ChevronRight size={13} color="#9CA3AF" />
                        <span style={{ background: '#E8F5E9', border: '1px solid #A5D6A7', color: '#1B5E20', padding: '3px 8px', borderRadius: '6px', fontWeight: 700 }}>10. Booking</span>
                      </div>
                    </div>

                    {/* CTAs and Deep Screen Launchers */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
                      
                      {/* Primary Launch Button */}
                      <button
                        type="button"
                        onClick={() => onSelectProject('ongo')}
                        style={{
                          background: '#1F4F3D',
                          color: '#FFFFFF',
                          border: 'none',
                          borderRadius: '14px',
                          padding: '13px 26px',
                          fontSize: '15px',
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '10px',
                          boxShadow: '0 4px 14px rgba(31, 79, 61, 0.28)',
                          transition: 'background 0.15s ease, transform 0.15s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = '#174032';
                          e.currentTarget.style.transform = 'translateY(-1px)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = '#1F4F3D';
                          e.currentTarget.style.transform = 'translateY(0)';
                        }}
                      >
                        <span>Launch Ongo V1 Survey</span>
                        <ArrowRight size={18} />
                      </button>

                      {/* Quick Screen Jump Buttons */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '12px', color: '#6B7280', fontWeight: 600 }}>Jump to:</span>
                        <button
                          type="button"
                          onClick={() => handleLaunchOngoScreen('1')}
                          style={{
                            background: '#F3F4F6',
                            border: '1px solid #E5E7EB',
                            borderRadius: '8px',
                            padding: '6px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#374151',
                            cursor: 'pointer'
                          }}
                        >
                          Screen 1 (Start)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLaunchOngoScreen('7')}
                          style={{
                            background: '#F3F4F6',
                            border: '1px solid #E5E7EB',
                            borderRadius: '8px',
                            padding: '6px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#374151',
                            cursor: 'pointer'
                          }}
                        >
                          Screen 7 (Physician)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLaunchOngoScreen('9')}
                          style={{
                            background: '#F3F4F6',
                            border: '1px solid #E5E7EB',
                            borderRadius: '8px',
                            padding: '6px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#374151',
                            cursor: 'pointer'
                          }}
                        >
                          Screen 9 (Plan)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLaunchOngoScreen('10')}
                          style={{
                            background: '#F3F4F6',
                            border: '1px solid #E5E7EB',
                            borderRadius: '8px',
                            padding: '6px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#374151',
                            cursor: 'pointer'
                          }}
                        >
                          Screen 10 (Payment)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLaunchOngoScreen('24')}
                          style={{
                            background: '#F3F4F6',
                            border: '1px solid #E5E7EB',
                            borderRadius: '8px',
                            padding: '6px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#374151',
                            cursor: 'pointer'
                          }}
                        >
                          Screen 24 (Calendar)
                        </button>
                      </div>

                    </div>

                  </div>
                </div>

              </div>

              {/* V2 Survey Card (Active Workspace) */}
              <div style={{
                background: '#FFFFFF',
                borderRadius: '24px',
                border: '2px solid #10B981',
                boxShadow: '0 12px 32px rgba(16, 185, 129, 0.09)',
                padding: '32px',
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
              }}>
                
                {/* Active V2 Status Badge */}
                <div style={{
                  position: 'absolute',
                  top: '20px',
                  right: '24px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#ECFDF5',
                  color: '#065F46',
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '11.5px',
                  fontWeight: 800,
                  letterSpacing: '0.04em'
                }}>
                  <Sparkles size={12} color="#059669" />
                  <span>V2 SURVEY • ACTIVE WORKSPACE</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', flexWrap: 'wrap' }}>
                  
                  {/* Left Icon Accent */}
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '18px',
                    background: 'linear-gradient(135deg, #065F46 0%, #10B981 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 8px 16px rgba(16, 185, 129, 0.25)',
                    color: '#FFF'
                  }}>
                    <OngoClockIcon size={34} coralColor="#FCD34D" whiteColor="#FFFFFF" />
                  </div>

                  {/* Right Content */}
                  <div style={{ flex: 1, minWidth: '280px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                      <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#111827', margin: 0 }}>
                        Ongo Weight Loss — V2 Survey
                      </h3>
                      <span style={{
                        background: '#065F46',
                        color: '#FFF',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: '6px'
                      }}>
                        Ready for Updates
                      </span>
                    </div>

                    <p style={{ fontSize: '15px', color: '#4B5563', lineHeight: 1.55, margin: '0 0 16px', maxWidth: '820px' }}>
                      Dedicated V2 survey flow duplicated from V1, completely isolated in its own workspace (<code style={{ background: '#F3F4F6', padding: '2px 6px', borderRadius: '4px', fontSize: '13px' }}>src/projects/ongo-v2/</code>). Ready for your upcoming screen modifications, design changes, and flow adjustments in the next prompt.
                    </p>

                    {/* Key Feature Tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '22px' }}>
                      <span style={{ fontSize: '12px', background: '#ECFDF5', color: '#065F46', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Sparkles size={13} color="#059669" />
                        Isolated V2 Workspace
                      </span>
                      <span style={{ fontSize: '12px', background: '#ECFDF5', color: '#065F46', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <CheckCircle2 size={13} color="#059669" />
                        25 Interactive Screens Cloned
                      </span>
                      <span style={{ fontSize: '12px', background: '#ECFDF5', color: '#065F46', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Zap size={13} color="#059669" />
                        Full Autofill QA Included
                      </span>
                      <span style={{ fontSize: '12px', background: '#ECFDF5', color: '#065F46', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Smartphone size={13} color="#059669" />
                        Mobile & Desktop Toggles
                      </span>
                    </div>

                    {/* CTAs and Deep Screen Launchers */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
                      
                      {/* Primary Launch Button */}
                      <button
                        type="button"
                        onClick={() => onSelectProject('ongo-v2')}
                        style={{
                          background: 'linear-gradient(135deg, #065F46 0%, #059669 100%)',
                          color: '#FFFFFF',
                          border: 'none',
                          borderRadius: '14px',
                          padding: '13px 26px',
                          fontSize: '15px',
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '10px',
                          boxShadow: '0 4px 14px rgba(5, 150, 105, 0.28)',
                          transition: 'background 0.15s ease, transform 0.15s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'translateY(-1px)';
                          e.currentTarget.style.boxShadow = '0 6px 18px rgba(5, 150, 105, 0.35)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = '0 4px 14px rgba(5, 150, 105, 0.28)';
                        }}
                      >
                        <Sparkles size={17} />
                        <span>Launch Ongo V2 Survey</span>
                        <ArrowRight size={18} />
                      </button>

                      {/* Quick Screen Jump Buttons */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '12px', color: '#6B7280', fontWeight: 600 }}>Jump in V2:</span>
                        <button
                          type="button"
                          onClick={() => handleLaunchOngoV2Screen('1')}
                          style={{
                            background: '#F3F4F6',
                            border: '1px solid #E5E7EB',
                            borderRadius: '8px',
                            padding: '6px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#374151',
                            cursor: 'pointer'
                          }}
                        >
                          Screen 1 (Start)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLaunchOngoV2Screen('7')}
                          style={{
                            background: '#F3F4F6',
                            border: '1px solid #E5E7EB',
                            borderRadius: '8px',
                            padding: '6px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#374151',
                            cursor: 'pointer'
                          }}
                        >
                          Screen 7 (Physician)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLaunchOngoV2Screen('9')}
                          style={{
                            background: '#F3F4F6',
                            border: '1px solid #E5E7EB',
                            borderRadius: '8px',
                            padding: '6px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#374151',
                            cursor: 'pointer'
                          }}
                        >
                          Screen 9 (Plan)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLaunchOngoV2Screen('10')}
                          style={{
                            background: '#F3F4F6',
                            border: '1px solid #E5E7EB',
                            borderRadius: '8px',
                            padding: '6px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#374151',
                            cursor: 'pointer'
                          }}
                        >
                          Screen 10 (Payment)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLaunchOngoV2Screen('24')}
                          style={{
                            background: '#F3F4F6',
                            border: '1px solid #E5E7EB',
                            borderRadius: '8px',
                            padding: '6px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#374151',
                            cursor: 'pointer'
                          }}
                        >
                          Screen 24 (Calendar)
                        </button>
                      </div>

                    </div>

                  </div>
                </div>

              </div>

              {/* V3 Survey Card (3 Screens Hub) */}
              <div style={{
                background: '#FFFFFF',
                borderRadius: '24px',
                border: '2px solid #2563EB',
                boxShadow: '0 12px 32px rgba(37, 99, 235, 0.09)',
                padding: '32px',
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
              }}>
                
                {/* Active V3 Status Badge */}
                <div style={{
                  position: 'absolute',
                  top: '20px',
                  right: '24px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#EFF6FF',
                  color: '#1D4ED8',
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '11.5px',
                  fontWeight: 800,
                  letterSpacing: '0.04em'
                }}>
                  <Sparkles size={12} color="#2563EB" />
                  <span>V3 FLOW • 5 SCREENS</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', flexWrap: 'wrap' }}>
                  
                  {/* Left Icon Accent */}
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '18px',
                    background: 'linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 8px 16px rgba(37, 99, 235, 0.25)',
                    color: '#FFF'
                  }}>
                    <OngoClockIcon size={34} coralColor="#93C5FD" whiteColor="#FFFFFF" />
                  </div>

                  {/* Right Content */}
                  <div style={{ flex: 1, minWidth: '280px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                      <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#111827', margin: 0 }}>
                        Ongo Weight Loss — V3 Flow
                      </h3>
                      <span style={{
                        background: '#1E40AF',
                        color: '#FFF',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: '6px'
                      }}>
                        5 Screens
                      </span>
                    </div>

                    <p style={{ fontSize: '15px', color: '#4B5563', lineHeight: 1.55, margin: '0 0 16px', maxWidth: '820px' }}>
                      A focused 5-screen clinical intake and scheduling experience: (1) Create Account, (2) Profile Details, (3) Schedule Consultation, (4) Review &amp; confirm details with direct edit options, and (5) Consultation confirmed with support care team.
                    </p>

                    {/* Key Feature Tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '22px' }}>
                      <span style={{ fontSize: '12px', background: '#EFF6FF', color: '#1D4ED8', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <CheckCircle2 size={13} color="#2563EB" />
                        Screen 1: Create Account
                      </span>
                      <span style={{ fontSize: '12px', background: '#EFF6FF', color: '#1D4ED8', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <UserCheck size={13} color="#2563EB" />
                        Screen 2: Profile Details
                      </span>
                      <span style={{ fontSize: '12px', background: '#EFF6FF', color: '#1D4ED8', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Calendar size={13} color="#2563EB" />
                        Screen 3: Schedule Consultation
                      </span>
                      <span style={{ fontSize: '12px', background: '#EFF6FF', color: '#1D4ED8', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <ShieldCheck size={13} color="#2563EB" />
                        Screen 4: Review &amp; Confirm
                      </span>
                      <span style={{ fontSize: '12px', background: '#EFF6FF', color: '#1D4ED8', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Check size={13} color="#2563EB" />
                        Screen 5: Consultation Confirmed
                      </span>
                    </div>

                    {/* Flow Phase Breadcrumbs Bar */}
                    <div style={{
                      background: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      borderRadius: '14px',
                      padding: '14px 18px',
                      marginBottom: '24px'
                    }}>
                      <div style={{ fontSize: '12px', fontWeight: 800, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '10px' }}>
                        V3 5-Screen Progression
                      </div>
                      <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '12px',
                        color: '#475569'
                      }}>
                        <span style={{ background: '#FFF', border: '1px solid #CBD5E1', padding: '4px 8px', borderRadius: '6px', fontWeight: 600 }}>1. Create Account</span>
                        <ChevronRight size={13} color="#94A3B8" />
                        <span style={{ background: '#FFF', border: '1px solid #CBD5E1', padding: '4px 8px', borderRadius: '6px', fontWeight: 600 }}>2. Profile Details</span>
                        <ChevronRight size={13} color="#94A3B8" />
                        <span style={{ background: '#FFF', border: '1px solid #CBD5E1', padding: '4px 8px', borderRadius: '6px', fontWeight: 600 }}>3. Schedule Consultation</span>
                        <ChevronRight size={13} color="#94A3B8" />
                        <span style={{ background: '#FFF', border: '1px solid #CBD5E1', padding: '4px 8px', borderRadius: '6px', fontWeight: 600 }}>4. Review &amp; Confirm</span>
                        <ChevronRight size={13} color="#94A3B8" />
                        <span style={{ background: '#EFF6FF', border: '1px solid #93C5FD', color: '#1D4ED8', padding: '4px 8px', borderRadius: '6px', fontWeight: 700 }}>5. Consultation Confirmed</span>
                      </div>
                    </div>

                    {/* CTAs and Deep Screen Launchers */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
                      
                      {/* Primary Launch Button */}
                      <button
                        type="button"
                        onClick={() => onSelectProject('ongo-v3')}
                        style={{
                          background: 'linear-gradient(135deg, #1E40AF 0%, #2563EB 100%)',
                          color: '#FFFFFF',
                          border: 'none',
                          borderRadius: '14px',
                          padding: '13px 26px',
                          fontSize: '15px',
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '10px',
                          boxShadow: '0 4px 14px rgba(37, 99, 235, 0.28)',
                          transition: 'background 0.15s ease, transform 0.15s ease'
                        }}
                      >
                        <Sparkles size={17} />
                        <span>Launch Ongo V3 Flow</span>
                        <ArrowRight size={18} />
                      </button>

                      {/* Quick Screen Jump Buttons */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '12px', color: '#6B7280', fontWeight: 600 }}>Jump in V3:</span>
                        <button
                          type="button"
                          onClick={() => handleLaunchOngoV3Screen('1')}
                          style={{
                            background: '#F3F4F6',
                            border: '1px solid #E5E7EB',
                            borderRadius: '8px',
                            padding: '6px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#374151',
                            cursor: 'pointer'
                          }}
                        >
                          Screen 1 (Create Account)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLaunchOngoV3Screen('2')}
                          style={{
                            background: '#F3F4F6',
                            border: '1px solid #E5E7EB',
                            borderRadius: '8px',
                            padding: '6px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#374151',
                            cursor: 'pointer'
                          }}
                        >
                          Screen 2 (Profile Details)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLaunchOngoV3Screen('3')}
                          style={{
                            background: '#F3F4F6',
                            border: '1px solid #E5E7EB',
                            borderRadius: '8px',
                            padding: '6px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#374151',
                            cursor: 'pointer'
                          }}
                        >
                          Screen 3 (Schedule Consultation)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLaunchOngoV3Screen('4')}
                          style={{
                            background: '#F3F4F6',
                            border: '1px solid #E5E7EB',
                            borderRadius: '8px',
                            padding: '6px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#374151',
                            cursor: 'pointer'
                          }}
                        >
                          Screen 4 (Review &amp; Confirm)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLaunchOngoV3Screen('5')}
                          style={{
                            background: '#F3F4F6',
                            border: '1px solid #E5E7EB',
                            borderRadius: '8px',
                            padding: '6px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#374151',
                            cursor: 'pointer'
                          }}
                        >
                          Screen 5 (Consultation Confirmed)
                        </button>
                      </div>

                    </div>

                  </div>
                </div>

              </div>

            </div>
          </section>
        )}

        {/* ========================================================= */}
        {/* SECTION 2: COMPETITORS                                    */}
        {/* ========================================================= */}
        {(filterCategory === 'all' || filterCategory === 'competitors') && (
          <section style={{ marginBottom: '56px' }}>
            
            {/* Section Heading Banner */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              paddingBottom: '14px',
              borderBottom: '2px solid #DCD9D0',
              marginBottom: '24px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: '#F9E547',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#12110F'
                }}>
                  <Scale size={20} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#111827', margin: 0, letterSpacing: '-0.02em' }}>
                      Competitors
                    </h2>
                    <span style={{
                      background: '#F3F4F6',
                      color: '#374151',
                      fontSize: '11px',
                      fontWeight: 800,
                      padding: '3px 8px',
                      borderRadius: '8px',
                      letterSpacing: '0.04em'
                    }}>
                      6 BENCHMARKS AVAILABLE
                    </span>
                  </div>
                  <p style={{ fontSize: '13.5px', color: '#6B7280', margin: '2px 0 0' }}>
                    Leading telehealth GLP-1 intake flows analyzed for conversion speed, pricing architecture, and clinical UX
                  </p>
                </div>
              </div>

              <div style={{ fontSize: '12.5px', color: '#4B5563', fontWeight: 600 }}>
                1. Join Fridays &bull; 2. Join Mochi &bull; 3. Eden Health &bull; 4. Science &amp; Co &bull; 5. RxSaludable &bull; 6. GoodRx
              </div>
            </div>

            {/* Competitors Unified Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
              {[
                {
                  id: 'join-fridays',
                  badge: 'COMPETITOR 1',
                  status: '10 Screens (Complete)',
                  countPill: '10 Screens',
                  title: 'Join Fridays',
                  url: 'joinfridays.com/onboarding',
                  description: 'Rapid 10-screen clinical onboarding flow focusing on multi-month membership bundles ($99/mo to $249/3mo), provider video matchmaking, and fast GLP-1 checkout.',
                  accentGradient: 'linear-gradient(90deg, #363F33, #FF5E36)',
                  badgeBg: '#FFF1EE',
                  badgeColor: '#FF5E36',
                  badgeBorder: '#FFD5CB',
                  primaryColor: '#363F33',
                  logoNode: (
                    <div style={{ height: '50px', padding: '0 16px', borderRadius: '14px', background: '#F4F7F2', border: '1px solid #D3DECE', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img src={fridaysLogoImg} alt="Join Fridays" style={{ height: '24px', width: 'auto', objectFit: 'contain' }} />
                    </div>
                  ),
                  highlights: [
                    'Multi-Month Packages ($99/mo–$249/3mo)',
                    'Provider Video Match & Weight/BMI Graph',
                    '1-Click Autofill Demo Included'
                  ],
                  jumps: [
                    { label: 'Step 1 (Support)', onClick: () => handleLaunchFridaysFrame(1) },
                    { label: 'Step 7 (Provider)', onClick: () => handleLaunchFridaysFrame(7) },
                    { label: 'Step 9 (Pricing)', onClick: () => handleLaunchFridaysFrame(9) },
                    { label: 'Step 10 (Checkout)', onClick: () => handleLaunchFridaysFrame(10) }
                  ],
                  cta: 'Launch Join Fridays Flow'
                },
                {
                  id: 'join-mochi',
                  badge: 'COMPETITOR 2',
                  status: '29 Frames (Complete)',
                  countPill: '29 Frames',
                  title: 'Join Mochi',
                  url: 'app.joinmochi.com/eligibility',
                  description: 'Exact 1:1 replica of Join Mochi’s 29-frame clinical eligibility survey with introductory offer modal, 6-month weight projection curve, Trustpilot proof, and insurance upload.',
                  accentGradient: 'linear-gradient(90deg, #000045, #4F46E5)',
                  badgeBg: '#EAEAF2',
                  badgeColor: '#000045',
                  badgeBorder: '#D4D4EA',
                  primaryColor: '#000045',
                  logoNode: (
                    <div style={{ height: '50px', padding: '0 18px', borderRadius: '14px', background: '#000045', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MochiLogo width={60} height={28} color="#FFFFFF" />
                    </div>
                  ),
                  highlights: [
                    '6-Month Weight Loss Projection Curve',
                    'Trustpilot 4.5/5 Proof & Insurance Card Upload',
                    'Subscription ($79/mo) + Medication Plan Tiers'
                  ],
                  jumps: [
                    { label: 'Frame 1 (Offer)', onClick: () => handleLaunchMochiFrame('frame-1') },
                    { label: 'Frame 13 (Projection)', onClick: () => handleLaunchMochiFrame('frame-13') },
                    { label: 'Frame 26 (Account)', onClick: () => handleLaunchMochiFrame('frame-26') },
                    { label: 'Frame 28 (Plans)', onClick: () => handleLaunchMochiFrame('frame-28') }
                  ],
                  cta: 'Launch Join Mochi Flow'
                },
                {
                  id: 'join-eden',
                  badge: 'COMPETITOR 3',
                  status: '25 Steps (Complete)',
                  countPill: '25 Steps',
                  title: 'Eden Health',
                  url: 'app.eden.health/intake/weightloss-v2',
                  description: '25-step Teleform GLP-1 funnel featuring standard vs. microdose selection, live BMI ring gauge, conditional clinical consents, and transparent $99/$129 checkout.',
                  accentGradient: 'linear-gradient(90deg, #1D1D1F, #52525B)',
                  badgeBg: '#F4F4F5',
                  badgeColor: '#1D1D1F',
                  badgeBorder: '#E4E4E7',
                  primaryColor: '#1D1D1F',
                  logoNode: (
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                      <img src={edenTileLogo} alt="Eden Health" style={{ width: '50px', height: '50px', borderRadius: '14px', objectFit: 'cover', boxShadow: '0 4px 12px rgba(4, 57, 39, 0.16)' }} />
                      <div style={{ height: '50px', padding: '0 14px', borderRadius: '14px', background: '#FAF9F6', border: '1px solid #E5E7EB', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                        <EdenLogo height={24} />
                      </div>
                    </div>
                  ),
                  highlights: [
                    'Live BMI Ring Gauge & Off-Label BMI Consent',
                    'Conditional Dose-Reduction Gate & Pharmacy Badges',
                    '$99 Semaglutide / $129 Tirzepatide + 10% Warranty'
                  ],
                  jumps: [
                    { label: 'Step 1 (Goals)', onClick: () => handleLaunchEdenFrame(1) },
                    { label: 'Step 3 (BMI)', onClick: () => handleLaunchEdenFrame(3) },
                    { label: 'Step 23 (Summary)', onClick: () => handleLaunchEdenFrame(23) },
                    { label: 'Step 25 (Checkout)', onClick: () => handleLaunchEdenFrame(25) }
                  ],
                  cta: 'Launch Eden Health Flow'
                },
                {
                  id: 'science-and-co',
                  badge: 'COMPETITOR 4',
                  status: '11 Steps (Complete)',
                  countPill: '11 Steps',
                  title: 'Science & Co',
                  url: 'intake.science.co/glp1-dosage/goal',
                  description: '11-step Next.js GLP-1 dosage intake funnel with clean #f4fafa clinical canvas, electric blue #0362fe accents, and Satoshi / Inter typography.',
                  accentGradient: 'linear-gradient(90deg, #0362fe, #2A9D8F)',
                  badgeBg: '#EFF6FF',
                  badgeColor: '#0362fe',
                  badgeBorder: '#BFDBFE',
                  primaryColor: '#0362fe',
                  logoNode: (
                    <div style={{ height: '50px', padding: '0 16px', borderRadius: '14px', background: '#f4fafa', border: '1px solid #d6e7ea', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <ScienceLogo height={26} />
                    </div>
                  ),
                  highlights: [
                    'Live BMI Eligibility + Accordion Medical Screening',
                    'Tirzepatide / Semaglutide 1–6 Month Plan Selector',
                    'Summary-Top Checkout (Card, Klarna, Affirm)'
                  ],
                  jumps: [
                    { label: 'Step 1 (Goal)', onClick: () => handleLaunchScienceFrame(1) },
                    { label: 'Step 2 (BMI)', onClick: () => handleLaunchScienceFrame(2) },
                    { label: 'Step 9 (Plan)', onClick: () => handleLaunchScienceFrame(9) },
                    { label: 'Step 11 (Checkout)', onClick: () => handleLaunchScienceFrame(11) }
                  ],
                  cta: 'Launch Science & Co Flow'
                },
                {
                  id: 'rx-saludable',
                  badge: 'COMPETITOR 5',
                  status: '17 Steps (Complete)',
                  countPill: '17 Steps',
                  title: 'RxSaludable',
                  url: 'start.rxsaludable.com/start-online-visit/glp-offer',
                  description: 'Bilingual English/Español GLP-1 intake funnel featuring Dr. Ozita trust badge, member testimonials, $80 OFF promo countdown, and $0-due-today checkout.',
                  accentGradient: 'linear-gradient(90deg, #17974c, #3B8E6D)',
                  badgeBg: '#ECFDF5',
                  badgeColor: '#17974c',
                  badgeBorder: '#A7F3D0',
                  primaryColor: '#17974c',
                  logoNode: (
                    <div style={{ height: '50px', padding: '0 16px', borderRadius: '14px', background: '#FFFFFF', border: '1px solid #E5E7EB', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <RxSaludableLogo height={24} />
                    </div>
                  ),
                  highlights: [
                    'Bilingual Provider Header & Testimonials',
                    '$80 OFF Offer + 4-Tier Plan Selector',
                    '$0 Due Today Mint Summary Checkout'
                  ],
                  jumps: [
                    { label: 'Step 1 (Goal)', onClick: () => handleLaunchRxSaludableFrame(1) },
                    { label: 'Step 11 (Reviews)', onClick: () => handleLaunchRxSaludableFrame(11) },
                    { label: 'Step 15 (Plans)', onClick: () => handleLaunchRxSaludableFrame(15) },
                    { label: 'Step 17 (Checkout)', onClick: () => handleLaunchRxSaludableFrame(17) }
                  ],
                  cta: 'Launch RxSaludable Flow'
                },
                {
                  id: 'good-rx',
                  badge: 'COMPETITOR 6',
                  status: '34 Steps (Deduped)',
                  countPill: '34 Steps',
                  title: 'GoodRx',
                  url: 'goodrx.com/subscriptions/conditions/weight-loss',
                  description: 'Brand-name-only GLP-1 telehealth flow featuring Wheel clinical intake, pharmacy chain & store locator, ID/selfie verification, and $39/mo consult + pharmacy pickup checkout.',
                  accentGradient: 'linear-gradient(90deg, #F9E547, #12110F)',
                  badgeBg: '#FEFCE8',
                  badgeColor: '#854D0E',
                  badgeBorder: '#FDE047',
                  primaryColor: '#12110F',
                  logoNode: (
                    <div style={{ height: '50px', padding: '0 16px', borderRadius: '14px', background: '#FFFFFF', border: '1px solid #E5E7EB', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img src={goodrxLogo} alt="GoodRx" style={{ height: '24px', width: 'auto' }} />
                    </div>
                  ),
                  highlights: [
                    'Brand-Name GLP-1s (Wegovy, Zepbound, Foundayo)',
                    '12-Chain Local Pharmacy & Store Selector',
                    '3-Stage Roadmap + ID & Selfie Verification'
                  ],
                  jumps: [
                    { label: 'Step 1 (Intro)', onClick: () => handleLaunchGoodRxFrame(1) },
                    { label: 'Step 23 (Treatments)', onClick: () => handleLaunchGoodRxFrame(23) },
                    { label: 'Step 24 (Pharmacy)', onClick: () => handleLaunchGoodRxFrame(24) },
                    { label: 'Step 34 (Checkout)', onClick: () => handleLaunchGoodRxFrame(34) }
                  ],
                  cta: 'Launch GoodRx Flow'
                }
              ].map((card) => (
                <div
                  key={card.id}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '18px',
                    border: '1px solid #DCD9D0',
                    padding: '28px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 4px 18px rgba(18, 17, 15, 0.04)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '5px',
                      background: card.accentGradient
                    }}
                  />

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          background: card.badgeBg,
                          color: card.badgeColor,
                          fontSize: '11.5px',
                          fontWeight: 800,
                          padding: '4px 10px',
                          borderRadius: '8px',
                          border: `1px solid ${card.badgeBorder}`
                        }}
                      >
                        {card.badge}
                      </div>
                      <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#6B7280' }}>
                        {card.status}
                      </span>
                    </div>

                    <div style={{ marginBottom: '16px' }}>{card.logoNode}</div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#111827', margin: 0 }}>
                        {card.title}
                      </h3>
                      <span
                        style={{
                          fontSize: '11.5px',
                          background: card.primaryColor,
                          color: '#FFFFFF',
                          padding: '2px 8px',
                          borderRadius: '6px',
                          fontWeight: 700
                        }}
                      >
                        {card.countPill}
                      </span>
                    </div>
                    <p style={{ fontSize: '13px', color: '#6B7280', margin: '0 0 12px', fontWeight: 600 }}>
                      {card.url}
                    </p>

                    <p style={{ fontSize: '14px', color: '#4B5563', lineHeight: 1.55, margin: '0 0 16px' }}>
                      {card.description}
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '18px' }}>
                      {card.highlights.map((h) => (
                        <div key={h} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#1F2937', fontWeight: 600 }}>
                          <Check size={15} color={card.primaryColor} />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    <div
                      style={{
                        background: '#F8F6F0',
                        border: '1px solid #DCD9D0',
                        borderRadius: '12px',
                        padding: '10px 12px',
                        fontSize: '12px',
                        color: '#4B4943',
                        marginBottom: '18px',
                        lineHeight: 1.6
                      }}
                    >
                      <span style={{ fontWeight: 600, marginRight: '8px' }}>Quick jump:</span>
                      {card.jumps.map((j, idx) => (
                        <span
                          key={j.label}
                          onClick={j.onClick}
                          style={{
                            color: card.primaryColor,
                            fontWeight: 700,
                            cursor: 'pointer',
                            textDecoration: 'underline',
                            marginRight: idx < card.jumps.length - 1 ? '10px' : 0
                          }}
                        >
                          {j.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(card.id)}
                    style={{
                      width: '100%',
                      background: card.primaryColor,
                      color: '#FFFFFF',
                      border: 'none',
                      height: '48px',
                      borderRadius: '9999px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      fontWeight: 700,
                      fontSize: '14.5px',
                      cursor: 'pointer',
                      transition: 'opacity 0.15s ease'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
                  >
                    <span>{card.cta}</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              ))}
            </div>

          </section>
        )}

        {/* ========================================================= */}
        {/* SECTION 3: COMPARISON MATRIX & ARCHITECTURE               */}
        {/* ========================================================= */}
        <section style={{
          background: '#FFFFFF',
          borderRadius: '20px',
          border: '1px solid #DCD9D0',
          padding: '32px',
          boxShadow: '0 4px 18px rgba(18, 17, 15, 0.04)'
        }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <BookOpenCheck size={22} color="#12110F" />
            <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#12110F', margin: 0 }}>
              Telehealth Architecture Comparison Matrix
            </h3>
          </div>
          <p style={{ fontSize: '14px', color: '#4B4943', margin: '0 0 24px', lineHeight: 1.5 }}>
            Analyze strategic differences in intake depth, physician trust generation, pricing disclosure, and checkout friction.
          </p>

          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '13.5px',
              textAlign: 'left'
            }}>
              <thead>
                <tr style={{ background: '#F8F6F0', borderBottom: '2px solid #12110F' }}>
                  <th style={{ padding: '12px 16px', color: '#374151', fontWeight: 800 }}>Feature / Dimension</th>
                  <th style={{ padding: '12px 16px', color: '#1F4F3D', fontWeight: 800, background: '#F0F9F2' }}>
                    🌿 Ongo (V1 Survey)
                  </th>
                  <th style={{ padding: '12px 16px', color: '#363F33', fontWeight: 800 }}>
                    🟠 1. Join Fridays
                  </th>
                  <th style={{ padding: '12px 16px', color: '#000045', fontWeight: 800 }}>
                    🟣 2. Join Mochi
                  </th>
                  <th style={{ padding: '12px 16px', color: '#1D1D1F', fontWeight: 800 }}>
                    🖤 3. Eden Health
                  </th>
                  <th style={{ padding: '12px 16px', color: '#0362fe', fontWeight: 800 }}>
                    🔵 4. Science &amp; Co
                  </th>
                  <th style={{ padding: '12px 16px', color: '#17974c', fontWeight: 800 }}>
                    💚 5. RxSaludable
                  </th>
                  <th style={{ padding: '12px 16px', color: '#854D0E', fontWeight: 800 }}>
                    🟡 6. GoodRx
                  </th>
                </tr>
              </thead>
              <tbody>
                
                <tr style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#111827' }}>Total Screen Count</td>
                  <td style={{ padding: '14px 16px', color: '#1F4F3D', fontWeight: 700, background: '#FAFCFA' }}>
                    25 Screens + 4 branches
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>10 Structured Screens</td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>29 Single-question Frames</td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>25 Teleform Steps</td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>11 Next.js Intake Steps</td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>17 Bilingual Steps</td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>34 Deduped Steps</td>
                </tr>

                <tr style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#111827' }}>Clinical Intake Model</td>
                  <td style={{ padding: '14px 16px', color: '#1F4F3D', background: '#FAFCFA' }}>
                    Full clinical intake (medical history, routine, allergies, ID upload)
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Rapid qualification questionnaire with focused health screening
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Micro-step eligibility quiz + 6-month projection calculation
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Single-question Teleform + live BMI ring gauge + conditional consent gates
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Grouped accordion conditions + instant BMI eligibility + dosage start preference
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Behavioral motivation quiz + bilingual provider trust + $80 OFF promo funnel
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Warmup BMI + Descope auth + Wheel 13-question clinical &amp; contraindication intake
                  </td>
                </tr>

                <tr style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#111827' }}>Physician Introduction</td>
                  <td style={{ padding: '14px 16px', color: '#1F4F3D', background: '#FAFCFA' }}>
                    Profile card, credentials & video introduction before plan selection
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Provider video card with clinical philosophy and consultation details
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Provider communication preference quiz + care team profile
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Animated care-review progress screen with physician portrait
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    State-licensed clinician matching disclosed at contact &amp; summary
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Persistent Dr. Ozita avatar badge (&ldquo;Se habla espa&ntilde;ol&rdquo;) + 5 member reviews
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Wheel telehealth partner + &ldquo;No compounds / FDA approved&rdquo; trust screen
                  </td>
                </tr>

                <tr style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#111827' }}>Pricing Architecture</td>
                  <td style={{ padding: '14px 16px', color: '#1F4F3D', background: '#FAFCFA' }}>
                    Transparent all-in compounded GLP-1 ($299/mo) bundled plan
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Multi-month tiering ($99/mo to $249/3mo) + compound GLP-1
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Subscription ($79/mo) + medication copay or compounding tiers
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    All-in Semaglutide ($99/mo) &amp; Tirzepatide ($129/mo) + 10% weight-loss warranty
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Tirzepatide ($109–$129/mo) &amp; Semaglutide ($79–$99/mo) with same-price dosing
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    $80 OFF first shipment + 1–12 mo tiers ($99–$152/mo Sema) + $0 due today
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    $39/mo telehealth subscription + separate brand-name pharmacy pickup ($199–$299+/mo)
                  </td>
                </tr>

                <tr style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#111827' }}>Verification & Safety Gates</td>
                  <td style={{ padding: '14px 16px', color: '#1F4F3D', background: '#FAFCFA' }}>
                    In-flow government photo ID upload, shipping address, GLP-1 past dose check
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    State licensing verification, medical exclusions checklist
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Insurance card photo upload, prior medication history, safety exclusions
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Off-label BMI consent, dose-reduction restart agreement, diabetes Rx &amp; allergy screens
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Accordion contraindication screening, allergy &amp; Rx free-text validation, state match
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Password account creation + TCPA SMS/phone verification + HSA/FSA eligibility
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    HIPAA &amp; Wheel consent + 2-step Photo ID &amp; Selfie upload + USPS address check
                  </td>
                </tr>

                <tr>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#111827' }}>Appointment & Fulfillment</td>
                  <td style={{ padding: '14px 16px', color: '#1F4F3D', fontWeight: 700, background: '#FAFCFA' }}>
                    Live calendar booking slot selector with confirmation receipt
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Post-checkout video consultation scheduling via provider dashboard
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Post-payment provider matching and asynchronous message portal
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Deferred card charge until clinician approval (48h) + free expedited shipping
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Only charged if prescribed + free overnight shipping &amp; Klarna/Affirm BNPL
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    48h clinician review + free next-day shipping + patient portal tracking
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4B5563' }}>
                    Local pharmacy chain &amp; store pickup selector (12 chains) or home delivery
                  </td>
                </tr>

              </tbody>
            </table>
          </div>

        </section>

      </div>
    </div>
  );
}
