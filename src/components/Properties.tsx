import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiArrowRight, FiMapPin, FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const categories = [
  'All', 'Residential', 'Villas', 'Builder Floors', 'Commercial', 'Investment', 'Retail', 'Premium Plots', 'Agricultural'
];

const properties = [
  {
    id: 1,
    title: 'Premium Villa',
    location: 'Model Town, Panipat',
    type: 'Luxury Villa',
    category: 'Villas',
    img: 'https://images.pexels.com/photos/8143683/pexels-photo-8143683.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900',
    features: ['4 BHK', 'Private Garden', 'Modular Kitchen', 'Premium Finish'],
    tag: 'FEATURED',
  },
  {
    id: 2,
    title: 'Luxury Residence',
    location: 'HUDA Sector, Panipat',
    type: 'Premium House',
    category: 'Residential',
    img: 'https://images.pexels.com/photos/7174110/pexels-photo-7174110.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900',
    features: ['3 BHK', 'Corner Plot', 'Vastu Compliant', 'Ready to Move'],
    tag: 'HOT',
  },
  {
    id: 3,
    title: 'Commercial Complex',
    location: 'GT Road, Panipat',
    type: 'Commercial Property',
    category: 'Commercial',
    img: 'https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900',
    features: ['High Footfall', 'Prime Location', 'Ample Parking', 'Investment Grade'],
    tag: 'INVESTMENT',
  },
  {
    id: 4,
    title: 'Builder Floor',
    location: 'Geeta Colony, Panipat',
    type: 'Builder Floor',
    category: 'Builder Floors',
    img: 'https://images.pexels.com/photos/7031600/pexels-photo-7031600.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900',
    features: ['Independent Floor', 'Separate Entry', 'Modern Design', 'Gated Society'],
    tag: 'NEW',
  },
  {
    id: 5,
    title: 'Premium Plot',
    location: 'TDI City, Panipat',
    type: 'Residential Plot',
    category: 'Premium Plots',
    img: 'https://images.pexels.com/photos/12545534/pexels-photo-12545534.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900',
    features: ['Clear Title', 'Approved Layout', 'Road Facing', 'Near Amenities'],
    tag: 'PLOTS',
  },
  {
    id: 6,
    title: 'Retail Showroom Space',
    location: 'Railway Road, Panipat',
    type: 'Retail Shop',
    category: 'Retail',
    img: 'https://images.pexels.com/photos/3071587/pexels-photo-3071587.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900',
    features: ['Ground Floor', 'High Visibility', 'Commercial Zone', 'Ready for Fit-out'],
    tag: 'COMMERCIAL',
  },
  {
    id: 7,
    title: 'Investment Property',
    location: 'Ansal Township, Panipat',
    type: 'Investment Asset',
    category: 'Investment',
    img: 'https://images.pexels.com/photos/7174115/pexels-photo-7174115.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900',
    features: ['High ROI Potential', 'Rental Income', 'Appreciation Zone', 'Clean Documents'],
    tag: 'INVEST',
  },
  {
    id: 8,
    title: 'Agricultural Land',
    location: 'Outskirts, Panipat',
    type: 'Agricultural Land',
    category: 'Agricultural',
    img: 'https://images.pexels.com/photos/29547311/pexels-photo-29547311.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900',
    features: ['Fertile Land', 'Road Access', 'Water Facility', 'Clear Ownership'],
    tag: 'LAND',
  },
];

const PropertyCard: React.FC<{ property: typeof properties[0]; index: number }> = ({ property, index }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 4) * 0.1 }}
      className="property-card gold-glow-hover"
      style={{ borderRadius: '2px' }}
    >
      {/* Image */}
      <div className="card-img relative" style={{ minHeight: '220px', aspectRatio: '16/9', overflow: 'hidden' }}>
        <img
          src={property.img}
          alt={property.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          loading="lazy"
        />
        <div className="absolute inset-0 img-overlay" />
        {/* Tag */}
        <div className="absolute top-4 left-4">
          <span className="category-pill">{property.tag}</span>
        </div>
        {/* Type */}
        <div className="absolute bottom-4 left-4 right-4">
          <p style={{ fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.15em', color: 'rgba(201,168,76,0.8)', textTransform: 'uppercase', marginBottom: '4px' }}>
            {property.type}
          </p>
          <h3 className="text-white font-serif" style={{ fontSize: '1.3rem', fontWeight: 600 }}>
            {property.title}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '20px' }}>
        {/* Location */}
        <div className="flex items-center gap-2 mb-4" style={{ color: 'rgba(201,168,76,0.7)' }}>
          <FiMapPin size={12} />
          <span style={{ fontFamily: 'Montserrat', fontSize: '0.72rem', letterSpacing: '0.08em' }}>
            {property.location}
          </span>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-5">
          {property.features.map((f) => (
            <span
              key={f}
              className="tag-badge"
            >
              {f}
            </span>
          ))}
        </div>

        {/* Price Note */}
        <div
          className="mb-5 py-3 px-4 text-center"
          style={{ background: 'rgba(201,168,76,0.05)', border: '1px solid rgba(201,168,76,0.12)' }}
        >
          <p style={{ fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.2em', color: 'rgba(201,168,76,0.7)', textTransform: 'uppercase' }}>
            CONTACT FOR PRICING
          </p>
        </div>

        {/* CTAs */}
        <div className="flex gap-2">
          <a
            href="tel:+917988224583"
            className="btn-gold flex-1 text-center"
            style={{ padding: '10px 12px', fontSize: '0.65rem' }}
          >
            <FiPhone size={12} /> Inquire
          </a>
          <a
            href="https://wa.me/917988224583"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex-1 text-center"
            style={{ padding: '10px 12px', fontSize: '0.65rem', color: '#25D366', borderColor: 'rgba(37,211,102,0.4)' }}
          >
            <FaWhatsapp size={14} /> WhatsApp
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Properties: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const filtered = activeCategory === 'All'
    ? properties
    : properties.filter((p) => p.category === activeCategory);

  return (
    <section id="properties" className="section-pad" style={{ background: 'var(--navy)', position: 'relative' }}>
      <div className="bg-dots absolute inset-0 pointer-events-none" />
      <div className="container-luxury relative z-10" ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="section-label justify-center" style={{ justifyContent: 'center' }}>
            Premium Opportunities
          </div>
          <h2 className="font-serif text-white mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 600 }}>
            Discover Premium Property
            <br />
            <span className="gold-text">Opportunities</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '560px', margin: '0 auto', lineHeight: 1.8, fontSize: '0.95rem' }}>
            From luxury villas to investment plots, explore our curated selection 
            of premium properties across Panipat's most sought-after locations.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                fontFamily: 'Montserrat',
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                padding: '8px 18px',
                border: activeCategory === cat ? '1px solid #c9a84c' : '1px solid rgba(201,168,76,0.2)',
                background: activeCategory === cat ? 'rgba(201,168,76,0.15)' : 'transparent',
                color: activeCategory === cat ? '#c9a84c' : 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
            gap: '24px',
          }}
        >
          {filtered.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a href="tel:+917988224583" className="btn-gold">
            View All Properties <FiArrowRight size={14} />
          </a>
          <p style={{ marginTop: '12px', color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', fontFamily: 'Montserrat' }}>
            Call us for complete property portfolio
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Properties;
