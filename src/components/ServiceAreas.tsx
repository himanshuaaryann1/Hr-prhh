import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMapPin } from 'react-icons/fi';

const areas = [
  { name: 'Geeta Colony', type: 'Residential Hub', icon: '🏡' },
  { name: 'Model Town', type: 'Premium Zone', icon: '🏘️' },
  { name: 'HUDA Sectors', type: 'Planned Development', icon: '🏗️' },
  { name: 'TDI City', type: 'Township', icon: '🌆' },
  { name: 'Ansal Township', type: 'Integrated Colony', icon: '🏙️' },
  { name: 'Eldeco', type: 'Residential Projects', icon: '🏠' },
  { name: 'GT Road', type: 'Commercial Corridor', icon: '🏢' },
  { name: 'Industrial Area', type: 'Commercial Zone', icon: '🏭' },
  { name: 'Railway Road', type: 'Business District', icon: '🛍️' },
  { name: 'Across Panipat', type: 'All Localities', icon: '📍' },
];

const ServiceAreas: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      id="service-areas"
      className="section-pad"
      style={{ background: 'var(--navy)', position: 'relative' }}
      ref={ref}
    >
      <div className="bg-dots absolute inset-0 pointer-events-none" />
      <div className="container-luxury relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="section-label justify-center" style={{ justifyContent: 'center' }}>
            Our Coverage
          </div>
          <h2 className="font-serif text-white mb-4" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', fontWeight: 600 }}>
            Serving All of <span className="gold-text">Panipat</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', maxWidth: '500px', margin: '0 auto', lineHeight: 1.8, fontSize: '0.9rem' }}>
            From premium residential colonies to commercial corridors — 
            we have deep expertise across every major area in Panipat.
          </p>
        </motion.div>

        {/* Map + Cards layout */}
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '48px', alignItems: 'start' }}
          className="areas-grid"
        >
          {/* Left: Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div
              style={{
                width: '100%',
                borderRadius: '2px',
                overflow: 'hidden',
                border: '1px solid rgba(201,168,76,0.2)',
                minHeight: '320px',
                aspectRatio: '4 / 3',
                position: 'relative',
              }}
            >
              <iframe
                title="Thakral Real Estate Location - Panipat"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3495.697993428!2d76.96917!3d29.38769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ddb4e6e6d8def%3A0x3ee58ea3e81cdaa5!2sGeeta%20Colony%2C%20Panipat%2C%20Haryana!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(85%) hue-rotate(180deg) saturate(0.6) brightness(0.9)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              {/* Map overlay label */}
              <div style={{
                position: 'absolute',
                top: '16px',
                left: '16px',
                background: 'rgba(10,14,26,0.92)',
                border: '1px solid rgba(201,168,76,0.3)',
                padding: '10px 16px',
                backdropFilter: 'blur(10px)',
              }}>
                <div style={{ fontFamily: 'Montserrat', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.15em', color: '#c9a84c', textTransform: 'uppercase' }}>
                  📍 Geeta Colony, Panipat
                </div>
              </div>
            </div>

            {/* Address card below map */}
            <div
              className="glass-card mt-4"
              style={{ padding: '20px 24px' }}
            >
              <div className="flex items-start gap-3">
                <FiMapPin size={16} color="#c9a84c" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <p style={{ color: 'white', fontSize: '0.875rem', fontWeight: 600, marginBottom: '4px' }}>
                    Thakral Real Estate & Construction
                  </p>
                  <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.8rem', lineHeight: 1.6 }}>
                    Near Mandir Road, Geeta Colony,<br />
                    Panipat, Haryana — India
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Area Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '12px',
              }}
            >
              {areas.map((area, i) => (
                <motion.div
                  key={area.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.05 }}
                  className="area-card"
                >
                  <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{area.icon}</div>
                  <h4 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: '0.78rem', color: 'white', marginBottom: '4px', letterSpacing: '0.04em' }}>
                    {area.name}
                  </h4>
                  <p style={{ color: 'rgba(201,168,76,0.6)', fontSize: '0.65rem', fontFamily: 'Montserrat', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    {area.type}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-6 p-6 text-center"
              style={{ background: 'rgba(201,168,76,0.04)', border: '1px solid rgba(201,168,76,0.12)' }}
            >
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', marginBottom: '16px', lineHeight: 1.7 }}>
                Don't see your area? We cover all localities in and around Panipat.
              </p>
              <a href="tel:+917988224583" className="btn-gold">
                Ask About Your Area
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .areas-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default ServiceAreas;
