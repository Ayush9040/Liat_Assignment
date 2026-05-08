'use client';

import { motion } from 'framer-motion';

const stats = [
  { label: 'Annual Visitors', value: '4.8M+', sub: '40% Year-over-Year Growth' },
  { label: 'Dwell Time', value: '125m', sub: 'Average Stay Duration' },
  { label: 'Repeat Visitors', value: '92%', sub: 'Returning 4+ Times Annually' },
  { label: 'Total Scale', value: '3M', sub: 'Square Feet of Destination' },
];

export default function WhyAmericanDream() {
  return (
    <div style={{ height: '100%', padding: '6% 10%', display: 'flex', alignItems: 'center' }}>
      <div style={{ width: '100%' }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>The Power of <span className="text-gold">Scale</span></h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px' }}>
            Located in the heart of the New York Metropolitan area, American Dream is more than a mall—it's a massive, mixed-use platform for global brands.
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '2rem' 
        }}>
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass"
              style={{ padding: '2rem', borderRadius: '4px' }}
            >
              <div style={{ fontSize: '0.8rem', color: 'var(--primary)', letterSpacing: '0.2em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                {stat.label}
              </div>
              <div style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ marginTop: '4rem', display: 'flex', gap: '4rem', alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--primary)' }}>Strategic Proximity</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Minutes from Manhattan. Adjacent to MetLife Stadium. 
              Capturing 20M+ residents and 65M+ annual NYC tourists.
            </p>
          </div>
          <div style={{ flex: 1.5, height: '250px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden', position: 'relative' }}>
            <img 
              src="https://images.unsplash.com/photo-1522083165195-3424ed129620?auto=format&fit=crop&q=80&w=1200" 
              alt="NYC Proximity"
              style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }}
            />
            <div style={{ 
              position: 'absolute', 
              top: '50%', 
              left: '50%', 
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              width: '100%'
            }}>
              <span style={{ color: 'var(--primary)', letterSpacing: '0.4em', fontSize: '0.7rem', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>Meadowlands, NJ</span>
              <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>15 MIN TO MANHATTAN</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
