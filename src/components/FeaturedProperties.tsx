import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMapPin, FiPhone, FiArrowRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const featured = [
  {
    id: 1,
    title: 'The Grand Villa Estate',
    location: 'Model Town, Panipat',
    type: 'Luxury Villa',
    size: '4 BHK | 3200 sq ft',
    features: ['Private Garden', 'Modular Kitchen', 'Covered Parking', 'Premium Security'],
    img: 'https://images.pexels.com/photos/37070080/pexels-photo-37070080.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000',
    badge: 'EXCLUSIVE',
    badgeColor: '#c9a84c',
  },
  {
    id: 2,
    title: 'Premium Apartment Complex',
    location: 'HUDA Sector 25, Panipat',
    type: 'Premium Apartments',
    size: '3 BHK | 1800 sq ft',
    features: ['Club House', 'Swimming Pool', 'Children Play Area', '24/7 Security'],
    img: 'https://images.pexels.com/photos/14998334/pexels-photo-14998334.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000',
    badge: 'PREMIUM',
    badgeColor: '#c9a84c',
  },
  {
    id: 3,
    title: 'Luxury Commercial Tower',
    location: 'GT Road, Panipat',
    type: 'Commercial Complex',
    size: 'Multiple Units Available',
    features: ['Prime Frontage', 'High Footfall Zone', 'Power Backup', 'Lift Facility'],
    img: 'https://images.pexels.com/photos/2077956/pexels-photo-2077956.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000',
    badge: 'INVESTMENT',
    badgeColor: '#e8c97a',
  },
];

const FeaturedProperties: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      className="section-pad"
      style={{ background: 'var(--navy-mid)', position: 'relative', overflow: 'hidden' }}
      ref={ref}
    >
      <div className="bg-grid absolute inset-0 pointer-events-none" />

      <div className="container-luxury relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="section-label justify-center" style={{ justifyContent: 'center' }}>
            Handpicked For You
          </div>
          <h2 className="font-serif text-white mb-4" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', fontWeight: 600 }}>
            Featured <span className="gold-text">Properties</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', maxWidth: '480px', margin: '0 auto', lineHeight: 1.8, fontSize: '0.9rem' }}>
            Curated premium properties representing the finest real estate opportunities in Panipat.
          </p>
        </motion.div>

        {/* Large Cinematic Cards */}
        <div className="flex flex-col gap-8">
          {featured.map((prop, i) => (
            <motion.div
              key={prop.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              style={{
                display: 'grid',
                gridTemplateColumns: i % 2 === 0 ? '3fr 2fr' : '2fr 3fr',
                border: '1px solid rgba(201,168,76,0.12)',
                overflow: 'hidden',
                transition: 'all 0.4s ease',
              }}
              className="featured-card"
            >
              {/* Image */}
              <div
                style={{
                  order: i % 2 === 0 ? 0 : 1,
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <img
                  src={prop.img}
                  alt={prop.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.7s ease',
                    minHeight: '260px',
                  }}
                  className="featured-img"
                  loading="lazy"
                />
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to right, rgba(10,14,26,0.3) 0%, transparent 60%)',
                }} />
                {/* Badge */}
                <div style={{ position: 'absolute', top: '20px', left: '20px' }}>
                  <span className="category-pill" style={{ background: `rgba(201,168,76,0.2)`, borderColor: prop.badgeColor, color: prop.badgeColor }}>
                    {prop.badge}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div
                style={{
                  order: i % 2 === 0 ? 1 : 0,
                  background: 'var(--navy-card)',
                  padding: 'clamp(28px, 4vw, 48px)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                <p style={{ fontFamily: 'Montserrat', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', color: 'rgba(201,168,76,0.7)', textTransform: 'uppercase', marginBottom: '8px' }}>
                  {prop.type}
                </p>
                <h3 className="font-serif text-white mb-3" style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)', fontWeight: 600, lineHeight: 1.2 }}>
                  {prop.title}
                </h3>

                <div className="flex items-center gap-2 mb-4" style={{ color: 'rgba(201,168,76,0.6)' }}>
                  <FiMapPin size={12} />
                  <span style={{ fontFamily: 'Montserrat', fontSize: '0.75rem', letterSpacing: '0.06em' }}>{prop.location}</span>
                </div>

                <div style={{ height: '1px', background: 'rgba(201,168,76,0.1)', marginBottom: '20px' }} />

                <div style={{ marginBottom: '4px' }}>
                  <p style={{ fontFamily: 'Montserrat', fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
                    Property Details
                  </p>
                  <p style={{ color: 'white', fontWeight: 600, fontSize: '0.875rem', marginBottom: '16px' }}>{prop.size}</p>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {prop.features.map((f) => (
                    <span key={f} className="tag-badge">{f}</span>
                  ))}
                </div>

                {/* Price Note */}
                <div style={{
                  background: 'rgba(201,168,76,0.04)',
                  border: '1px solid rgba(201,168,76,0.1)',
                  padding: '12px 16px',
                  marginBottom: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}>
                  <span style={{ fontSize: '1rem' }}>💰</span>
                  <span style={{ fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.15em', color: 'rgba(201,168,76,0.8)', textTransform: 'uppercase', fontWeight: 700 }}>
                    Contact for Pricing
                  </span>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a href="tel:+917988224583" className="btn-gold" style={{ padding: '11px 20px', fontSize: '0.65rem' }}>
                    <FiPhone size={12} /> Inquire Now
                  </a>
                  <a
                    href="https://wa.me/917988224583"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                    style={{ padding: '11px 20px', fontSize: '0.65rem', color: '#25D366', borderColor: 'rgba(37,211,102,0.4)' }}
                  >
                    <FaWhatsapp size={14} /> WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a href="tel:+917988224583" className="btn-gold">
            Explore All Properties <FiArrowRight size={14} />
          </a>
        </motion.div>
      </div>

      <style>{`
        .featured-card:hover {
          border-color: rgba(201,168,76,0.3) !important;
          box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 30px rgba(201,168,76,0.08);
        }
        .featured-card:hover .featured-img {
          transform: scale(1.05);
        }
        @media (max-width: 768px) {
          .featured-card {
            grid-template-columns: 1fr !important;
          }
          .featured-card > div {
            order: unset !important;
          }
          .featured-card > div:first-child {
            min-height: 240px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default FeaturedProperties;
