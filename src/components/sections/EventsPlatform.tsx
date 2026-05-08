'use client';

import { motion } from 'framer-motion';

export default function EventsPlatform() {
  return (
    <div className="flex-center" style={{ height: '100%', padding: '5% 10%', background: 'linear-gradient(rgba(5,5,5,1), rgba(20,20,20,1))' }}>
      <div style={{ display: 'flex', gap: '6rem', alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          <span style={{ color: 'var(--primary)', letterSpacing: '0.4em', fontSize: '0.8rem', marginBottom: '1rem', display: 'block' }}>
            The Global Stage
          </span>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '2rem', lineHeight: 1 }}>YOUR BRAND, <br />AMPLIFIED</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', lineHeight: 1.6 }}>
            From stadium-sized concerts to intimate luxury pop-ups, American Dream is a dynamic platform for activations that capture global attention.
          </p>

          <ul style={{ listStyle: 'none', marginBottom: '3rem' }}>
            {['Concert & Live Event Venues', 'Brand Activations & Pop-ups', 'Media & Digital Takeovers', 'Corporate Conventions'].map((item, i) => (
              <li key={i} style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%' }} />
                <span style={{ fontSize: '1.1rem' }}>{item}</span>
              </li>
            ))}
          </ul>

          <button className="glass" style={{ padding: '1.2rem 3rem', color: 'white', textTransform: 'uppercase', letterSpacing: '0.2em', cursor: 'pointer' }}>
            Book a Venue
          </button>
        </div>

        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
          {[
            'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=800'
          ].map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              style={{
                height: '200px',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--glass-border)',
                borderRadius: '4px',
                overflow: 'hidden'
              }}
            >
              <img src={img} alt={`Event ${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
