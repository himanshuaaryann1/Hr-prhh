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

const TrustBar: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="stats-bar" ref={ref}>
      <div className="container-luxury">
        <div
          className="grid py-12"
          style={{
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '0',
          }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col items-center text-center px-4 py-4 relative"
              style={{
                borderRight: i < stats.length - 1 ? '1px solid rgba(201,168,76,0.12)' : 'none',
              }}
            >
              <div className="mb-2" style={{ fontSize: '1.5rem' }}>{stat.icon}</div>
              <div
                className="font-serif gold-text"
                style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 700, lineHeight: 1, marginBottom: '6px' }}
              >
                {inView ? (
                  <CountUp end={stat.value} duration={2.5} separator="," />
                ) : (
                  '0'
                )}
                <span style={{ fontSize: '0.6em' }}>{stat.suffix}</span>
              </div>
              <div
                className="text-white"
                style={{ fontSize: 'clamp(0.6rem, 1vw, 0.75rem)', fontFamily: 'Montserrat', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.7 }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Responsive override for mobile */}
      <style>{`
        @media (max-width: 768px) {
          .stats-grid-override {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          .stats-grid-override {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
};

export default TrustBar;
