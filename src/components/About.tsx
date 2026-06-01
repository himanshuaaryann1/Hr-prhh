import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiArrowRight } from 'react-icons/fi';

const pillars = [
  { label: 'Real Estate Specialists', icon: '🏠' },
  { label: 'Property Consultants', icon: '📊' },
  { label: 'Land Experts', icon: '🗺️' },
  { label: 'Investment Advisors', icon: '💼' },
  { label: 'Construction Professionals', icon: '🏗️' },
];

const About: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section
      id="about"
      className="section-pad"
      style={{ background: 'var(--navy-mid)', position: 'relative', overflow: 'hidden' }}
      ref={ref}
    >
      {/* Decorative */}
      <div className="absolute right-0 top-0 w-1/3 h-full pointer-events-none hidden lg:block" style={{
        background: 'radial-gradient(ellipse at right center, rgba(201,168,76,0.04) 0%, transparent 70%)'
      }} />

      <div className="container-luxury relative z-10">
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '80px', alignItems: 'center' }}
          className="about-grid"
        >
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9 }}
            style={{ position: 'relative' }}
          >
            {/* Main Image */}
            <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '2px' }}>
              <img
                src="https://images.pexels.com/photos/7174113/pexels-photo-7174113.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900"
                alt="Premium Luxury Property"
                style={{ width: '100%', minHeight: '320px', aspectRatio: '4/3', objectFit: 'cover', display: 'block' }}
                loading="lazy"
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to bottom right, rgba(10,14,26,0.3) 0%, transparent 60%)'
              }} />
            </div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="glass-card gold-glow"
              style={{
                position: 'absolute',
                bottom: '24px',
                right: '24px',
                padding: '24px 28px',
                minWidth: '200px',
              }}
            >
              <div className="gold-text font-serif" style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1 }}>
                20+
              </div>
              <div style={{ fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', marginTop: '4px' }}>
                Years of Excellence
              </div>
              <div style={{ marginTop: '12px', height: '1px', background: 'rgba(201,168,76,0.3)' }} />
              <div style={{ marginTop: '12px', fontFamily: 'Montserrat', fontSize: '0.65rem', color: 'rgba(201,168,76,0.7)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Est. 2004 • Panipat
              </div>
            </motion.div>

            {/* Second small image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                width: '160px',
                height: '120px',
                overflow: 'hidden',
                border: '3px solid rgba(201,168,76,0.2)',
              }}
              className="hidden lg:block"
            >
              <img
                src="https://images.pexels.com/photos/8089172/pexels-photo-8089172.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=240&w=320"
                alt="Luxury Interior"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                loading="lazy"
              />
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            <div className="section-label">Our Story</div>
            <h2 className="font-serif text-white mb-6" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.75rem)', fontWeight: 600, lineHeight: 1.15 }}>
              Panipat's Most Trusted
              <br />
              <span className="gold-text">Real Estate Authority</span>
            </h2>

            <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.9, fontSize: '0.95rem', marginBottom: '20px' }}>
              Founded by Mr. Vikas Thakral with a vision to transform Panipat's real estate 
              landscape, Thakral Real Estate & Construction has grown into the city's most 
              respected property advisory firm and construction group.
            </p>
            <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.9, fontSize: '0.95rem', marginBottom: '32px' }}>
              With an unparalleled network spanning residential, commercial, and industrial 
              segments, we have facilitated over 5,000 successful property transactions — 
              creating wealth for thousands of families and investors across the region.
            </p>

            {/* Pillars */}
            <div className="flex flex-col gap-2 mb-8">
              {pillars.map((pillar, i) => (
                <motion.div
                  key={pillar.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                  className="flex items-center gap-3 py-3 px-4"
                  style={{ borderLeft: '2px solid rgba(201,168,76,0.3)', background: 'rgba(201,168,76,0.03)' }}
                >
                  <span style={{ fontSize: '1.1rem' }}>{pillar.icon}</span>
                  <span style={{ fontFamily: 'Montserrat', fontWeight: 600, fontSize: '0.78rem', letterSpacing: '0.06em', color: 'rgba(255,255,255,0.8)' }}>
                    {pillar.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <a href="tel:+917988224583" className="btn-gold">
              Speak With Us <FiArrowRight size={14} />
            </a>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 60px !important;
          }
          .about-grid > div:first-child {
            margin-bottom: 40px;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
