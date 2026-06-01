import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiArrowRight, FiPhone } from 'react-icons/fi';
import { Link } from 'react-scroll';

const InvestCTA: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section
      style={{ position: 'relative', overflow: 'hidden', padding: '80px 0' }}
      ref={ref}
    >
      {/* Background */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <img
          src="https://images.pexels.com/photos/7031598/pexels-photo-7031598.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=1600"
          alt="Premium Property"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(10,14,26,0.97) 0%, rgba(10,14,26,0.88) 60%, rgba(10,14,26,0.82) 100%)'
        }} />
      </div>

      {/* Gold border top/bottom */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.6) 50%, transparent)' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.6) 50%, transparent)' }} />

      <div className="container-luxury relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
          style={{ maxWidth: '800px', margin: '0 auto' }}
        >
          <div className="section-label justify-center" style={{ justifyContent: 'center', marginBottom: '20px' }}>
            Limited Opportunities
          </div>
          <h2 className="font-serif text-white mb-4" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', fontWeight: 600, lineHeight: 1.1 }}>
            Don't Miss Panipat's
            <br />
            <span className="shimmer-text">Best Investment Opportunities</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 'clamp(0.875rem, 1.5vw, 1.05rem)', lineHeight: 1.8, marginBottom: '36px', maxWidth: '600px', margin: '0 auto 36px' }}>
            Premium plots, villas, and commercial properties in Panipat's fastest 
            growing zones. Early investors see maximum appreciation. Speak with our 
            investment advisors today.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <Link to="properties" smooth duration={600} offset={-80}>
              <button className="btn-gold" style={{ padding: '16px 36px', fontSize: '0.78rem' }}>
                Explore Properties <FiArrowRight size={15} />
              </button>
            </Link>
            <a href="tel:+917988224583" className="btn-outline" style={{ padding: '16px 36px', fontSize: '0.78rem' }}>
              <FiPhone size={14} /> Call an Advisor
            </a>
          </div>

          {/* Quick Stats Row */}
          <div className="flex flex-wrap justify-center gap-8">
            {[
              { val: '₹100Cr+', label: 'Properties Transacted' },
              { val: '5000+', label: 'Happy Investors' },
              { val: '20+', label: 'Years Trusted' },
              { val: '100%', label: 'Transparent Deals' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="gold-text font-serif" style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.75rem)', fontWeight: 700, lineHeight: 1 }}>
                  {s.val}
                </div>
                <div style={{ fontFamily: 'Montserrat', fontSize: '0.6rem', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', marginTop: '4px' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InvestCTA;
