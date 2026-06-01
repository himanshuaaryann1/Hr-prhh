import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCheck } from 'react-icons/fi';

const benefits = [
  {
    icon: '📍',
    title: 'Prime Locations',
    desc: 'Strategically selected properties in Panipat\'s highest-demand zones with maximum growth potential.',
  },
  {
    icon: '📈',
    title: 'High Appreciation Areas',
    desc: 'Investments in corridors with proven track records of 15-25% annual value appreciation.',
  },
  {
    icon: '📋',
    title: 'Verified Documentation',
    desc: 'Every property undergoes thorough legal verification. Zero documentation issues guaranteed.',
  },
  {
    icon: '💼',
    title: 'Investment Guidance',
    desc: 'Expert advisors help you identify properties matching your investment goals and timelines.',
  },
  {
    icon: '🤝',
    title: 'Transparent Deals',
    desc: 'Complete transparency in every transaction. No hidden charges. No surprises. Ever.',
  },
  {
    icon: '🛡️',
    title: 'Professional Support',
    desc: 'Dedicated relationship managers for end-to-end support from search to registration.',
  },
  {
    icon: '🗺️',
    title: 'Local Market Expertise',
    desc: '20+ years of Panipat market knowledge. We know every street, every development, every opportunity.',
  },
  {
    icon: '💰',
    title: 'Best Value Deals',
    desc: 'Direct access to developers and landowners means better prices, better terms for our clients.',
  },
];

const WhyInvest: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      id="why-invest"
      className="section-pad"
      style={{ background: 'linear-gradient(135deg, var(--navy-light) 0%, var(--navy) 100%)', position: 'relative' }}
      ref={ref}
    >
      <div className="bg-grid absolute inset-0 pointer-events-none" />
      <div className="container-luxury relative z-10">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '80px',
            alignItems: 'center',
          }}
          className="why-invest-grid"
        >
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label">Why Choose Thakral</div>
            <h2 className="font-serif text-white mb-6" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', fontWeight: 600, lineHeight: 1.15 }}>
              Why Invest
              <br />
              <span className="gold-text">With Thakral</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.9, fontSize: '0.95rem', marginBottom: '28px' }}>
              With over two decades of deep market experience in Panipat, 
              Thakral Real Estate stands as the region's most trusted property 
              advisor for families, NRIs, and institutional investors alike.
            </p>

            {/* Key Points */}
            <div className="flex flex-col gap-3 mb-8">
              {[
                'Access to off-market exclusive listings',
                'End-to-end legal and registration support',
                'Portfolio review and investment planning',
                'Post-purchase rental assistance',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <div style={{
                    width: '20px',
                    height: '20px',
                    minWidth: '20px',
                    background: 'rgba(201,168,76,0.15)',
                    border: '1px solid rgba(201,168,76,0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: '2px'
                  }}>
                    <FiCheck size={11} color="#c9a84c" />
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                    {point}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a href="tel:+917988224583" className="btn-gold">
                Get Investment Advice
              </a>
              <a href="https://wa.me/917988224583" target="_blank" rel="noopener noreferrer" className="btn-outline">
                WhatsApp Now
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 mt-8">
              {['RERA Compliant', 'Verified Listings', 'Legal Clear', 'Trusted Since 2004'].map((badge) => (
                <div
                  key={badge}
                  className="tag-badge"
                >
                  {badge}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '16px',
            }}
          >
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
                className="service-card"
                style={{ padding: '24px 20px' }}
              >
                <div style={{ fontSize: '1.75rem', marginBottom: '10px' }}>{benefit.icon}</div>
                <h4 className="text-white mb-2" style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.05em' }}>
                  {benefit.title}
                </h4>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', lineHeight: 1.65 }}>
                  {benefit.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .why-invest-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default WhyInvest;
