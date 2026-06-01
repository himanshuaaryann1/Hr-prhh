import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiPhone } from 'react-icons/fi';

const leaders = [
  {
    name: 'Mr. Vikas Thakral',
    title: 'Founder & Real Estate Director',
    desc: 'Leading property sales, investments, and client relationships with decades of industry expertise.',
    specialties: ['Property Sales', 'Investment Advisory', 'Client Relations', 'Market Analysis'],
    initial: 'VT',
    color: '#c9a84c',
  },
  {
    name: 'Mr. Arnav Thakral',
    title: 'Director – Construction & Development',
    desc: 'Leading construction projects, project execution, and future development initiatives across Panipat.',
    specialties: ['Project Management', 'Construction', 'Architecture', 'Development'],
    initial: 'AT',
    color: '#e8c97a',
  },
];

const Leadership: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section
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
          className="text-center mb-14"
        >
          <div className="section-label justify-center" style={{ justifyContent: 'center' }}>
            Our Leadership
          </div>
          <h2 className="font-serif text-white" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', fontWeight: 600 }}>
            Visionary Leadership,
            <br />
            <span className="gold-text">Proven Expertise</span>
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '32px',
            maxWidth: '900px',
            margin: '0 auto',
          }}
          className="leadership-grid"
        >
          {leaders.map((leader, i) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="leader-card"
              style={{ borderRadius: '2px' }}
            >
              {/* Top Gold Bar */}
              <div style={{ height: '3px', background: `linear-gradient(90deg, var(--gold-dark), var(--gold-light))` }} />

              <div style={{ padding: '40px 32px' }}>
                {/* Avatar */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    style={{
                      width: '72px',
                      height: '72px',
                      minWidth: '72px',
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, rgba(160,120,48,0.3) 0%, rgba(201,168,76,0.15) 100%)`,
                      border: `2px solid ${leader.color}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'Cormorant Garamond',
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      color: leader.color,
                    }}
                  >
                    {leader.initial}
                  </div>
                  <div>
                    <h3 className="text-white" style={{ fontFamily: 'Cormorant Garamond', fontSize: '1.4rem', fontWeight: 600, marginBottom: '2px' }}>
                      {leader.name}
                    </h3>
                    <p style={{ fontFamily: 'Montserrat', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--gold)', textTransform: 'uppercase' }}>
                      {leader.title}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div style={{ height: '1px', background: 'rgba(201,168,76,0.15)', marginBottom: '20px' }} />

                {/* Description */}
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', lineHeight: 1.75, marginBottom: '20px' }}>
                  {leader.desc}
                </p>

                {/* Specialties */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {leader.specialties.map((s) => (
                    <span key={s} className="tag-badge">{s}</span>
                  ))}
                </div>

                {/* Contact */}
                <a
                  href="tel:+917988224583"
                  className="flex items-center gap-2"
                  style={{
                    color: 'rgba(201,168,76,0.7)',
                    fontFamily: 'Montserrat',
                    fontSize: '0.72rem',
                    letterSpacing: '0.08em',
                    textDecoration: 'none',
                    transition: 'color 0.3s ease',
                  }}
                >
                  <FiPhone size={12} />
                  +91 79882 24583
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .leadership-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Leadership;
