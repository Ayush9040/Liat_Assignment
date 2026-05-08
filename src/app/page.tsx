'use client';

import { useState } from 'react';
import Section from '@/components/Section';
import Hero from '@/components/sections/Hero';
import WhyAmericanDream from '@/components/sections/WhyAmericanDream';
import TheAvenue from '@/components/sections/TheAvenue';
import Entertainment from '@/components/sections/Entertainment';
import DiningLifestyle from '@/components/sections/DiningLifestyle';
import EventsPlatform from '@/components/sections/EventsPlatform';
import Navigation from '@/components/Navigation';
import DetailModule from '@/components/DetailModule';

export default function Home() {
  const [moduleOpen, setModuleOpen] = useState(false);
  const [moduleTitle, setModuleTitle] = useState('');

  const openModule = (title: string) => {
    setModuleTitle(title);
    setModuleOpen(true);
  };

  return (
    <main className="scroll-container">
      <Navigation />
      
      <Section id="hero">
        <Hero />
      </Section>

      <Section id="why">
        <WhyAmericanDream />
      </Section>

      <Section id="luxury">
        <TheAvenue />
      </Section>

      <Section id="entertainment">
        <Entertainment />
      </Section>

      <Section id="dining">
        <DiningLifestyle />
      </Section>

      <Section id="events">
        <EventsPlatform />
      </Section>

      <Section id="contact" className="flex-center">
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>READY TO <span className="text-gold">DREAM?</span></h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>
            Connect with our commercial team to explore leasing and partnership opportunities.
          </p>
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center' }}>
            <button 
              className="glass" 
              style={{ padding: '1rem 3rem', cursor: 'pointer', color: 'white' }}
              onClick={() => openModule('Leasing Opportunities')}
            >
              Leasing
            </button>
            <button 
              className="glass" 
              style={{ padding: '1rem 3rem', cursor: 'pointer', color: 'white' }}
              onClick={() => openModule('Sponsorship & Partnerships')}
            >
              Sponsorship
            </button>
          </div>
        </div>
      </Section>

      <DetailModule 
        isOpen={moduleOpen} 
        onClose={() => setModuleOpen(false)} 
        title={moduleTitle}
      >
        {moduleTitle.includes('Leasing') ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
            <div>
              <h3 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Global Retail Platform</h3>
              <p style={{ lineHeight: 1.8, color: 'var(--text-muted)', marginBottom: '2rem' }}>
                Join the world's most innovative brands. From luxury flagships on The Avenue to high-traffic anchors, we provide the infrastructure for retail excellence.
              </p>
              <div style={{ background: 'var(--glass)', padding: '2rem', borderRadius: '4px' }}>
                <h4 style={{ marginBottom: '1rem', color: 'white' }}>Key Metrics</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Avg. Dwell Time</span>
                  <span>125+ Minutes</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Repeat Visitors</span>
                  <span>92% (4+ visits)</span>
                </div>
              </div>
            </div>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {['Flagship Experience', 'The Avenue (Luxury)', 'Discovery & Pop-ups', 'Premier Dining'].map((type) => (
                <div key={type} className="glass" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 500 }}>{type}</span>
                  <span className="text-gold" style={{ fontSize: '1.2rem' }}>→</span>
                </div>
              ))}
              <button style={{ background: 'var(--primary)', color: 'black', border: 'none', padding: '1.5rem', marginTop: '1rem', fontWeight: 700, cursor: 'pointer', textTransform: 'uppercase' }}>
                Download Leasing Deck
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
            <div>
              <h3 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Brand Partnerships</h3>
              <p style={{ lineHeight: 1.8, color: 'var(--text-muted)', marginBottom: '2rem' }}>
                Leverage 3 million square feet of high-impact media and experiential space. From naming rights to stadium-scale activations.
              </p>
              <div style={{ background: 'var(--glass)', padding: '2rem', borderRadius: '4px' }}>
                <h4 style={{ marginBottom: '1rem', color: 'white' }}>Opportunity Tiers</h4>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  • Global Naming Rights<br />
                  • Experiential Activations<br />
                  • Digital Media Network (400+ screens)<br />
                  • Seasonal Programming Sponsorship
                </div>
              </div>
            </div>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {['Stadium Proximity Access', 'Global Media Network', 'Experiential Events', 'Title Partnerships'].map((type) => (
                <div key={type} className="glass" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 500 }}>{type}</span>
                  <span className="text-gold" style={{ fontSize: '1.2rem' }}>→</span>
                </div>
              ))}
              <button style={{ background: 'var(--primary)', color: 'black', border: 'none', padding: '1.5rem', marginTop: '1rem', fontWeight: 700, cursor: 'pointer', textTransform: 'uppercase' }}>
                Contact Partnerships Team
              </button>
            </div>
          </div>
        )}
      </DetailModule>
    </main>
  );
}
