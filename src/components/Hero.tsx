import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiArrowRight, FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { HiOutlineChevronDown } from 'react-icons/hi';

const heroSlides = [
  {
    img: 'https://images.pexels.com/photos/8143683/pexels-photo-8143683.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920',
    tag: 'Luxury Villas & Residences',
  },
  {
    img: 'https://images.pexels.com/photos/7045711/pexels-photo-7045711.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920',
    tag: 'Premium Housing Projects',
  },
  {
    img: 'https://images.pexels.com/photos/33729480/pexels-photo-33729480.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920',
    tag: 'Commercial Developments',
  },
  {
    img: 'https://images.pexels.com/photos/8143677/pexels-photo-8143677.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920',
    tag: 'Investment Properties',
  },
];

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ height: '100svh', minHeight: '600px' }}
    >
      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <div className="w-full h-full overflow-hidden">
            <img
              src={heroSlides[currentSlide].img}
              alt={heroSlides[currentSlide].tag}
              className="w-full h-full object-cover hero-img-animate"
              style={{ objectPosition: 'center center' }}
            />
          </div>
          {/* Multi-layer overlay */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to right, rgba(10,14,26,0.97) 0%, rgba(10,14,26,0.75) 50%, rgba(10,14,26,0.45) 100%)'
          }} />
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to top, rgba(10,14,26,0.9) 0%, transparent 60%)'
          }} />
        </motion.div>
      </AnimatePresence>

      {/* Decorative Gold Lines */}
      <div className="absolute top-0 left-0 w-1 h-full hidden lg:block" style={{
        background: 'linear-gradient(180deg, transparent 0%, rgba(201,168,76,0.5) 30%, rgba(201,168,76,0.8) 50%, rgba(201,168,76,0.5) 70%, transparent 100%)'
      }} />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center container-luxury">
        <div className="max-w-3xl pt-20">

          {/* Slide Tag */}
          <motion.div
            key={`tag-${currentSlide}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="section-label mb-6"
            style={{ marginBottom: '24px' }}
          >
            {heroSlides[currentSlide].tag}
          </motion.div>

          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}
          >
            <h1
              className="font-serif text-white leading-none mb-4"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 600, lineHeight: 1.05 }}
            >
              PANIPAT'S PREMIER
              <br />
              <span className="shimmer-text">REAL ESTATE</span>
              <br />
              DESTINATION
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-3"
          >
            <div className="flex items-center gap-4 mb-5">
              {['BUY', 'SELL', 'INVEST', 'DEVELOP'].map((word, i) => (
                <React.Fragment key={word}>
                  <span
                    className="font-display font-700 tracking-widest"
                    style={{
                      fontFamily: 'Montserrat',
                      fontWeight: 700,
                      fontSize: 'clamp(0.65rem, 1.5vw, 0.875rem)',
                      letterSpacing: '0.2em',
                      color: '#c9a84c'
                    }}
                  >
                    {word}
                  </span>
                  {i < 3 && (
                    <span style={{ color: 'rgba(201,168,76,0.4)', fontSize: '0.6rem' }}>◆</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-white mb-8 max-w-xl"
            style={{ fontSize: 'clamp(0.875rem, 1.5vw, 1rem)', opacity: 0.75, lineHeight: 1.75 }}
          >
            Helping families, investors, and businesses find premium property opportunities 
            while building landmark developments across Panipat for over 20 years.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            <Link to="properties" smooth duration={600} offset={-80}>
              <button className="btn-gold">
                Explore Properties <FiArrowRight size={14} />
              </button>
            </Link>
            <Link to="contact" smooth duration={600} offset={-80}>
              <button className="btn-outline">
                Book Consultation
              </button>
            </Link>
            <a
              href="tel:+917988224583"
              className="btn-outline"
              style={{ gap: '8px', display: 'inline-flex', alignItems: 'center' }}
            >
              <FiPhone size={14} /> Call Now
            </a>
            <a
              href="https://wa.me/917988224583"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-semibold tracking-wider transition-all hover:opacity-80"
              style={{
                background: 'rgba(37,211,102,0.15)',
                border: '1px solid rgba(37,211,102,0.4)',
                color: '#25D366',
                padding: '13px 24px',
                fontSize: '0.72rem',
                fontFamily: 'Montserrat',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                whiteSpace: 'nowrap'
              }}
            >
              <FaWhatsapp size={16} /> WhatsApp
            </a>
          </motion.div>

          {/* Company name */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div style={{ width: '60px', height: '1px', background: 'rgba(201,168,76,0.5)', marginBottom: '10px' }} />
            <p style={{ fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.25em', color: 'rgba(201,168,76,0.7)', textTransform: 'uppercase' }}>
              Thakral Real Estate & Construction — Panipat, Haryana
            </p>
          </motion.div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className="transition-all duration-400"
            style={{
              width: i === currentSlide ? '32px' : '8px',
              height: '2px',
              background: i === currentSlide ? '#c9a84c' : 'rgba(201,168,76,0.3)',
              border: 'none',
              cursor: 'pointer',
              padding: 0
            }}
          />
        ))}
      </div>

      {/* Scroll Down */}
      <motion.div
        className="absolute bottom-8 right-8 z-10 scroll-indicator hidden md:flex flex-col items-center gap-2 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span style={{ fontFamily: 'Montserrat', fontSize: '0.6rem', letterSpacing: '0.2em', color: 'rgba(201,168,76,0.6)', writingMode: 'vertical-rl', textTransform: 'uppercase' }}>
          Scroll
        </span>
        <HiOutlineChevronDown size={16} color="rgba(201,168,76,0.6)" />
      </motion.div>
    </section>
  );
};

export default Hero;
