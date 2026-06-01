import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';

const stats = [
  { value: 6000, suffix: '+', label: 'Happy Clients', icon: '👥' },
  { value: 5000, suffix: '+', label: 'Properties Sold', icon: '🏠' },
  { value: 20, suffix: '+', label: 'Years Experience', icon: '🏆' },
  { value: 30, suffix: '+', label: 'Expert Team', icon: '👔' },
  { value: 100, suffix: '%', label: 'Client Focus', icon: '⭐' },
];

const TrustBarResponsive: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section
      className="stats-bar"
      ref={ref}
      style={{ padding: '0', overflowX: 'hidden' }}
    >
      <div
        className="container-luxury"
        style={{ padding: '48px 24px' }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '0',
          }}
          className="stats-responsive-grid"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
              style={{
                padding: '16px 8px',
                borderRight: i < stats.length - 1 ? '1px solid rgba(201,168,76,0.12)' : 'none',
              }}
            >
              <div style={{ fontSize: '1.25rem', marginBottom: '6px' }}>{stat.icon}</div>
              <div
                className="gold-text font-serif"
                style={{
                  fontSize: 'clamp(1.6rem, 3vw, 2.5rem)',
                  fontWeight: 700,
                  lineHeight: 1,
                  marginBottom: '4px',
                }}
              >
                {inView ? (
                  <CountUp end={stat.value} duration={2.5} separator="," />
                ) : '0'}
                <span style={{ fontSize: '0.6em' }}>{stat.suffix}</span>
              </div>
              <div
                style={{
                  fontFamily: 'Montserrat',
                  fontSize: 'clamp(0.55rem, 1vw, 0.7rem)',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.6)',
                  lineHeight: 1.3,
                  textAlign: 'center',
                }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .stats-responsive-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
          .stats-responsive-grid > div:nth-child(3) {
            border-right: none !important;
          }
          .stats-responsive-grid > div:nth-child(4) {
            border-right: 1px solid rgba(201,168,76,0.12) !important;
          }
          .stats-responsive-grid > div:nth-child(5) {
            border-right: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default TrustBarResponsive;
