'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const sections = [
  { id: 'hero', label: 'Intro' },
  { id: 'why', label: 'Why Us' },
  { id: 'luxury', label: 'The Avenue' },
  { id: 'entertainment', label: 'Attractions' },
  { id: 'dining', label: 'Dining' },
  { id: 'events', label: 'Events' },
];

export default function Navigation() {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav style={{ 
      position: 'fixed', 
      right: '2rem', 
      top: '50%', 
      transform: 'translateY(-50%)', 
      zIndex: 100,
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      alignItems: 'flex-end'
    }}>
      {sections.map((s) => (
        <a 
          key={s.id} 
          href={`#${s.id}`} 
          style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'inherit' }}
        >
          <motion.span 
            initial={{ opacity: 0, x: 10 }}
            whileHover={{ opacity: 1, x: 0 }}
            style={{ 
              fontSize: '0.7rem', 
              textTransform: 'uppercase', 
              letterSpacing: '0.2em',
              color: active === s.id ? 'var(--primary)' : 'var(--text-muted)'
            }}
          >
            {s.label}
          </motion.span>
          <div style={{ 
            width: active === s.id ? '12px' : '6px', 
            height: active === s.id ? '12px' : '6px', 
            borderRadius: '50%', 
            background: active === s.id ? 'var(--primary)' : 'var(--glass-border)',
            transition: 'all 0.3s ease',
            border: active === s.id ? 'none' : '1px solid var(--glass-border)'
          }} />
        </a>
      ))}
    </nav>
  );
}
