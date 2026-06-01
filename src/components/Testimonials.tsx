import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const testimonials = [
  {
    name: 'Rajesh Kumar Sharma',
    location: 'Geeta Colony, Panipat',
    role: 'Property Buyer',
    text: 'Thakral Real Estate made my dream home a reality. Their team guided me through every step — from property selection to registration. Professional, transparent, and genuinely caring about client needs.',
    rating: 5,
    initial: 'RK',
    propertyType: 'Residential Home',
  },
  {
    name: 'Sunita & Deepak Verma',
    location: 'Model Town, Panipat',
    role: 'Plot Investors',
    text: 'We invested in plots through Thakral and the documentation was spotless. Clear titles, proper approvals, and the location they recommended has already appreciated significantly. Highly recommended!',
    rating: 5,
    initial: 'DV',
    propertyType: 'Premium Plots',
  },
  {
    name: 'Anil Aggarwal',
    location: 'GT Road, Panipat',
    role: 'Commercial Property Owner',
    text: 'Their understanding of commercial real estate in Panipat is unmatched. They found me the perfect location for my showroom with excellent footfall. Mr. Vikas Thakral\'s advice was invaluable.',
    rating: 5,
    initial: 'AA',
    propertyType: 'Commercial Property',
  },
  {
    name: 'Meena Dhaliwal',
    location: 'HUDA, Panipat',
    role: 'NRI Investor',
    text: 'As an NRI, I was nervous about investing from abroad. Thakral\'s team handled everything professionally — video calls, document verification, everything. My property is now generating excellent rental income.',
    rating: 5,
    initial: 'MD',
    propertyType: 'Investment Property',
  },
  {
    name: 'Hardeep Singh',
    location: 'Ansal Colony, Panipat',
    role: 'Construction Client',
    text: 'We hired Thakral Construction for our home and the quality is outstanding. Arnav ji personally oversaw the project. Delivered on time, within budget, and the finishing is premium. Worth every rupee!',
    rating: 5,
    initial: 'HS',
    propertyType: 'Construction Project',
  },
  {
    name: 'Priya & Rohit Malhotra',
    location: 'TDI City, Panipat',
    role: 'First-Time Buyers',
    text: 'As first-time buyers, we were overwhelmed. Thakral\'s team patiently explained every aspect, showed us multiple options, and ensured we got the best deal within our budget. A truly premium experience!',
    rating: 5,
    initial: 'PM',
    propertyType: 'Builder Floor',
  },
];

const StarRating: React.FC<{ count: number }> = ({ count }) => (
  <div className="flex gap-1 mb-3">
    {Array.from({ length: count }).map((_, i) => (
      <span key={i} className="star">★</span>
    ))}
  </div>
);

const Testimonials: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  // Navigation helpers handled inline

  return (
    <section
      className="section-pad"
      style={{ background: 'var(--navy-mid)', position: 'relative', overflow: 'hidden' }}
      ref={ref}
    >
      <div className="bg-grid absolute inset-0 pointer-events-none" />

      {/* Gold accent */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 pointer-events-none" style={{
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
        top: '-100px',
      }} />

      <div className="container-luxury relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="section-label justify-center" style={{ justifyContent: 'center' }}>
            Client Stories
          </div>
          <h2 className="font-serif text-white mb-4" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', fontWeight: 600 }}>
            What Our Clients
            <br />
            <span className="gold-text">Say About Us</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', maxWidth: '480px', margin: '0 auto', lineHeight: 1.8, fontSize: '0.9rem' }}>
            6,000+ satisfied clients across Panipat trust Thakral for their property needs.
          </p>
        </motion.div>

        {/* Main Featured Testimonial */}
        <div style={{ maxWidth: '800px', margin: '0 auto 48px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="testimonial-card gold-glow"
              style={{ padding: '48px', borderRadius: '2px', textAlign: 'center' }}
            >
              {/* Quote mark */}
              <div style={{ fontFamily: 'Cormorant Garamond', fontSize: '5rem', color: 'rgba(201,168,76,0.15)', lineHeight: 0.8, marginBottom: '24px' }}>
                "
              </div>

              <StarRating count={testimonials[current].rating} />

              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)', lineHeight: 1.9, marginBottom: '32px', fontStyle: 'italic' }}>
                "{testimonials[current].text}"
              </p>

              <div style={{ height: '1px', background: 'rgba(201,168,76,0.15)', marginBottom: '24px' }} />

              <div className="flex items-center justify-center gap-4">
                <div style={{
                  width: '52px',
                  height: '52px',
                  minWidth: '52px',
                  borderRadius: '50%',
                  background: 'rgba(201,168,76,0.12)',
                  border: '2px solid rgba(201,168,76,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'Cormorant Garamond',
                  fontWeight: 700,
                  fontSize: '1rem',
                  color: '#c9a84c',
                }}>
                  {testimonials[current].initial}
                </div>
                <div className="text-left">
                  <p style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: '0.875rem', color: 'white', marginBottom: '2px' }}>
                    {testimonials[current].name}
                  </p>
                  <p style={{ fontFamily: 'Montserrat', fontSize: '0.65rem', color: 'rgba(201,168,76,0.7)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    {testimonials[current].location} · {testimonials[current].propertyType}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            style={{
              width: '44px',
              height: '44px',
              border: '1px solid rgba(201,168,76,0.3)',
              background: 'transparent',
              color: '#c9a84c',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(201,168,76,0.1)'; e.currentTarget.style.borderColor = '#c9a84c'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'; }}
          >
            <FiChevronLeft size={18} />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                style={{
                  width: i === current ? '24px' : '8px',
                  height: '2px',
                  background: i === current ? '#c9a84c' : 'rgba(201,168,76,0.25)',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            style={{
              width: '44px',
              height: '44px',
              border: '1px solid rgba(201,168,76,0.3)',
              background: 'transparent',
              color: '#c9a84c',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(201,168,76,0.1)'; e.currentTarget.style.borderColor = '#c9a84c'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'; }}
          >
            <FiChevronRight size={18} />
          </button>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-8 mt-14"
        >
          {[
            { val: '4.9/5', label: 'Client Rating' },
            { val: '6,000+', label: 'Happy Families' },
            { val: '20+', label: 'Years Trusted' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="gold-text font-serif" style={{ fontSize: '1.75rem', fontWeight: 700, lineHeight: 1 }}>
                {stat.val}
              </div>
              <div style={{ fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginTop: '4px' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
