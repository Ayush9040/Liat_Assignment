'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <div className="flex-center" style={{ height: '100%', position: 'relative' }}>
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: -1,
          opacity: 0.6
        }}
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-large-city-at-night-11005-large.mp4" type="video/mp4" />
      </video>
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.8))',
          zIndex: -1
        }}
      />
      
      <div style={{ textAlign: 'center', maxWidth: '900px', padding: '0 20px' }}>
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ 
            color: 'var(--primary)', 
            textTransform: 'uppercase', 
            letterSpacing: '0.4em', 
            fontSize: '0.9rem',
            marginBottom: '1rem',
            display: 'block'
          }}
        >
          The Future of Retail & Entertainment
        </motion.span>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: 0.9, marginBottom: '2rem' }}
        >
          AMERICAN <br /> <span className="text-gold">DREAM</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{ 
            color: 'var(--text-muted)', 
            fontSize: '1.2rem', 
            maxWidth: '600px', 
            margin: '0 auto 3rem',
            lineHeight: 1.6
          }}
        >
          3 Million Square Feet of Unparalleled Ambition. 
          A Global Destination where Luxury, Entertainment, and Innovation Converge.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <button 
            className="glass" 
            style={{ 
              padding: '1.2rem 3rem', 
              color: 'white', 
              fontSize: '1rem', 
              textTransform: 'uppercase', 
              letterSpacing: '0.2em',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--glass-border)'}
          >
            Experience the Dream
          </button>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', opacity: 0.5 }}
      >
        <ChevronDown size={32} />
      </motion.div>
    </div>
  );
}
