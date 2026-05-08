'use client';

import { motion } from 'framer-motion';

const attractions = [
  { name: 'DreamWorks Water Park', img: 'https://images.unsplash.com/photo-1542332213-31f87348057f?auto=format&fit=crop&q=80&w=800' },
  { name: 'Nickelodeon Universe', img: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&q=80&w=800' },
  { name: 'Big SNOW Indoor Ski', img: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&q=80&w=800' },
  { name: 'SEA LIFE Aquarium', img: 'https://images.unsplash.com/photo-1518331647614-7a1f04cd34cf?auto=format&fit=crop&q=80&w=800' },
];

export default function Entertainment() {
  return (
    <div style={{ height: '100%', padding: '5% 10%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <div style={{ marginBottom: '4rem', position: 'relative', zIndex: 1 }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Beyond <span className="text-gold">Retail</span></h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px' }}>
          Entertainment is the engine of our foot traffic. 50% of our footprint is dedicated to world-class attractions.
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(4, 1fr)', 
        gap: '1rem', 
        flex: 1,
        position: 'relative',
        zIndex: 1
      }}>
        {attractions.map((attr, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.02 }}
            style={{ 
              position: 'relative', 
              borderRadius: '8px', 
              overflow: 'hidden',
              cursor: 'pointer'
            }}
          >
            <img 
              src={attr.img} 
              alt={attr.name} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
            <div style={{ 
              position: 'absolute', 
              bottom: 0, 
              left: 0, 
              width: '100%', 
              padding: '2rem 1.5rem', 
              background: 'linear-gradient(transparent, rgba(0,0,0,0.9))' 
            }}>
              <h3 style={{ fontSize: '1rem', letterSpacing: '0.1em' }}>{attr.name}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
