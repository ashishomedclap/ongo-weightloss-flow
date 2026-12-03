import React from 'react';
import { ChevronRight } from 'lucide-react';
import oneInEightImg from '../../assets/rx-saludable/1-in-8.jpg';

export default function RxSaludableFrame8Interstitial({ onNext }) {
  return (
    <div style={{ width: '100%', maxWidth: '580px', margin: '12px auto 32px', padding: '0 16px', boxSizing: 'border-box' }}>
      <div
        style={{
          position: 'relative',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)'
        }}
      >
        <img
          src={oneInEightImg}
          alt="1 in 8 adults have taken a GLP-1"
          style={{ width: '100%', display: 'block', objectFit: 'cover', maxHeight: '560px' }}
        />
        <div
          style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            background: 'rgba(17, 24, 39, 0.42)',
            backdropFilter: 'blur(4px)',
            padding: '16px 22px',
            borderRadius: '10px',
            color: '#ffffff',
            maxWidth: '250px'
          }}
        >
          <div style={{ fontSize: '52px', fontWeight: 900, lineHeight: 1 }}>1 in 8</div>
          <div style={{ fontSize: '20px', fontWeight: 700, lineHeight: 1.2, marginTop: '6px' }}>
            adults have taken a GLP-1
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
        <button
          type="button"
          onClick={onNext}
          className="rxs-btn"
          style={{ width: 'auto', padding: '0 28px', height: '42px', fontSize: '14px' }}
        >
          <span>Next</span>
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
