'use client';

import { motion } from 'framer-motion';

const venues = [
  { name: 'Jarana', type: 'Signature Dining', img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800' },
  { name: 'Carpaccio', type: 'Italian Excellence', img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800' },
  { name: "House of 'B'", type: 'Casual Premium', img: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800' },
];

export default function DiningLifestyle() {
  return (
    <div style={{ height: '100%', display: 'flex' }}>
      <div style={{ flex: 1, padding: '10%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span style={{ color: 'var(--primary)', letterSpacing: '0.4em', fontSize: '0.8rem', marginBottom: '1rem', display: 'block' }}>
            Curated Flavors
          </span>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '2rem', lineHeight: 1 }}>DINING AS <br />EXPERIENCE</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', lineHeight: 1.6 }}>
            From Michelin-level service to global street food, dining at American Dream is a cultural journey.
            It's where culinary innovation meets the energy of the world's greatest destination.
          </p>

          <div style={{ display: 'grid', gap: '1rem' }}>
            {venues.map((venue, i) => (
              <div key={i} className="glass" style={{ padding: '1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{venue.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{venue.type}</div>
                </div>
                <div style={{ width: '40px', height: '1px', background: 'var(--primary)' }} />
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div style={{ flex: 1.5, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', padding: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ flex: 1.5, borderRadius: '8px', overflow: 'hidden' }}>
            <img src={venues[0].img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ flex: 1, borderRadius: '8px', overflow: 'hidden' }}>
            <img src={venues[2].img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
        <div style={{ borderRadius: '8px', overflow: 'hidden' }}>
          <img src={venues[1].img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>
    </div>
  );
}
