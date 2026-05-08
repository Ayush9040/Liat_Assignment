'use client';

import { motion } from 'framer-motion';

const brands = ['Hermès', 'Gucci', 'Louis Vuitton', 'Saint Laurent', 'Tiffany & Co.', 'Dolce & Gabbana'];

export default function TheAvenue() {
  return (
    <div style={{ height: '100%', display: 'flex' }}>
      <div style={{ flex: 1.2, position: 'relative', overflow: 'hidden' }}>
        <img 
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1500" 
          alt="Luxury"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100%', 
          background: 'linear-gradient(90deg, rgba(5,5,5,0.8) 0%, rgba(5,5,5,0) 50%)' 
        }} />
      </div>

      <div style={{ flex: 1, padding: '10%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span style={{ color: 'var(--primary)', letterSpacing: '0.4em', fontSize: '0.8rem', marginBottom: '1rem', display: 'block' }}>
            Flagship Luxury
          </span>
          <h2 style={{ fontSize: '4rem', marginBottom: '2rem', lineHeight: 1 }}>THE <br />AVENUE</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', lineHeight: 1.6 }}>
            A curated environment for the world's most prestigious fashion houses. 
            The Avenue at American Dream is the premier luxury destination in the Northeast.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
            {brands.map((brand, i) => (
              <div key={i} style={{ 
                borderBottom: '1px solid var(--glass-border)', 
                paddingBottom: '0.5rem', 
                fontSize: '1.1rem',
                letterSpacing: '0.1em'
              }}>
                {brand}
              </div>
            ))}
          </div>

          <button 
            style={{ 
              marginTop: '4rem', 
              background: 'transparent', 
              border: '1px solid var(--primary)', 
              padding: '1rem 2.5rem',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              fontSize: '0.8rem',
              cursor: 'pointer',
              color: 'white'
            }}
          >
            Leasing Inquiries
          </button>
        </motion.div>
      </div>
    </div>
  );
}
