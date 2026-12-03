import React from 'react';
import friendsCafeImg from '../../assets/rx-saludable/friends-cafe-latinas.webp';
import manParkImg from '../../assets/rx-saludable/man-park-tshirt.webp';
import womanMiamiImg from '../../assets/rx-saludable/woman-miami-walking.webp';
import manHenleyImg from '../../assets/rx-saludable/man-mature-henley.webp';
import womanTrailImg from '../../assets/rx-saludable/woman-trail-water-bottle.webp';

const TESTIMONIALS = [
  {
    name: 'Carolina M., Houston, TX',
    quote:
      '"I finally have the energy to say yes again — to my kids, to my friends, to life. Sunday cafecito feels like celebrating, not hiding."',
    badge: 'Down 47 lbs in 9 months · Results vary',
    img: friendsCafeImg,
    compensated: true
  },
  {
    name: 'Diego R., Phoenix, AZ',
    quote:
      '"My provider walked me through everything before I started. Now I\'m the dad chasing the soccer ball instead of watching from the bench."',
    badge: 'Down 31 lbs in 6 months · Results vary',
    img: manParkImg,
    compensated: false
  },
  {
    name: 'Yesenia T., Chicago, IL',
    quote:
      '"I started walking every morning because I actually wanted to. Fifty pounds later, my whole family comes with me."',
    badge: 'Lost 52 lbs in 10 months · Results vary',
    img: womanMiamiImg,
    compensated: true
  },
  {
    name: 'Rafael G., Denver, CO',
    quote:
      '"At 58 I wanted to be around — really around — for my grandkids. It came off steady, and I feel ten years younger."',
    badge: 'Down 28 lbs in 7 months · Results vary',
    img: manHenleyImg,
    compensated: false
  },
  {
    name: 'Marisol V., Los Angeles, CA',
    quote:
      '"Weekend hikes used to be impossible for me. Now it\'s our family thing — and I\'m usually the one leading the way."',
    badge: 'Lost 38 lbs in 8 months · Results vary',
    img: womanTrailImg,
    compensated: false,
    centered: true
  }
];

function TestimonialCard({ item }) {
  return (
    <div
      style={{
        background: '#ffffff',
        border: '1px solid #e5e7eb',
        borderRadius: '18px',
        overflow: 'hidden',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <img
        src={item.img}
        alt={item.name}
        style={{ width: '100%', height: '210px', objectFit: 'cover', display: 'block' }}
      />
      <div style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
        <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.5, color: '#111827' }}>
          {item.quote}
        </p>
        <div style={{ fontSize: '13px', fontWeight: 700, color: '#111827' }}>{item.name}</div>
        <div
          style={{
            display: 'inline-block',
            padding: '5px 12px',
            borderRadius: '12px',
            background: '#DCFCE7',
            color: '#15803D',
            fontSize: '12px',
            fontWeight: 600,
            lineHeight: 1.3
          }}
        >
          {item.badge}
        </div>
        {item.compensated && (
          <div style={{ fontSize: '11px', fontStyle: 'italic', color: '#6b7280' }}>
            Compensated for their time
          </div>
        )}
      </div>
    </div>
  );
}

export default function RxSaludableFrame11Testimonials({ onNext }) {
  return (
    <div style={{ width: '100%', maxWidth: '600px', margin: '16px auto 32px', padding: '0 16px', boxSizing: 'border-box' }}>
      <h1 style={{ fontSize: '26px', fontWeight: 800, textAlign: 'center', margin: '0 0 6px', color: '#111827' }}>
        Real members, real families.
      </h1>
      <p style={{ fontSize: '14px', textAlign: 'center', color: '#6b7280', margin: '0 0 24px' }}>
        Real people from our member community nationwide.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
        {TESTIMONIALS.slice(0, 4).map((item) => (
          <TestimonialCard key={item.name} item={item} />
        ))}
      </div>

      <div style={{ maxWidth: '290px', margin: '16px auto 0' }}>
        <TestimonialCard item={TESTIMONIALS[4]} />
      </div>

      <p style={{ fontSize: '11px', lineHeight: 1.45, color: '#9ca3af', margin: '24px 0 18px' }}>
        Testimonials reflect the experiences of individual members and are not a guarantee you&apos;ll have the same experience. Weight-loss results vary and may not be typical; individual results depend on diet, activity, starting weight, and other factors, and not every member achieves the same result. Members noted as &ldquo;compensated&rdquo; were compensated for their time. Statements have not been independently verified.
      </p>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          type="button"
          onClick={onNext}
          className="rxs-btn"
          style={{ width: 'auto', padding: '0 26px', height: '42px', fontSize: '14px' }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
