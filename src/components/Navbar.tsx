import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiMenu, FiX, FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const navLinks = [
  { label: 'Properties', to: 'properties' },
  { label: 'Investment', to: 'why-invest' },
  { label: 'About', to: 'about' },
  { label: 'Construction', to: 'construction' },
  { label: 'Service Areas', to: 'service-areas' },
  { label: 'Contact', to: 'contact' },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${scrolled ? 'nav-glass py-3' : 'bg-transparent py-5'}`}
        style={{ minHeight: '72px' }}
      >
        <div className="container-luxury flex items-center justify-between">
          {/* Logo */}
          <Link to="hero" smooth duration={600} className="flex flex-col cursor-pointer flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 flex-shrink-0" style={{
                background: 'linear-gradient(135deg, #a07830 0%, #c9a84c 50%, #e8c97a 100%)',
                clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
              }} />
              <div>
                <div className="font-display font-800 text-white tracking-widest" style={{ fontSize: '0.8rem', fontWeight: 800, letterSpacing: '0.18em' }}>
                  THAKRAL
                </div>
                <div className="gold-text" style={{ fontSize: '0.55rem', letterSpacing: '0.2em', fontFamily: 'Montserrat', fontWeight: 600 }}>
                  REAL ESTATE & CONSTRUCTION
                </div>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                smooth
                duration={600}
                offset={-80}
                className="nav-link cursor-pointer"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Buttons Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+917988224583"
              className="flex items-center gap-2 text-gold-light text-xs font-semibold tracking-wider transition-all hover:opacity-80"
              style={{ color: '#c9a84c', fontFamily: 'Montserrat', fontSize: '0.72rem' }}
            >
              <FiPhone size={14} />
              +91 79882 24583
            </a>
            <a
              href="https://wa.me/917988224583"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-xs"
              style={{ padding: '10px 20px', fontSize: '0.65rem' }}
            >
              <FaWhatsapp size={14} />
              WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex items-center justify-center w-10 h-10 text-white transition-colors hover:text-yellow-400"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 z-[1100] mobile-menu flex flex-col"
            style={{ paddingTop: '80px' }}
          >
            <div className="flex flex-col px-6 py-8 gap-2 flex-1 overflow-y-auto">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                >
                  <Link
                    to={link.to}
                    smooth
                    duration={600}
                    offset={-70}
                    onClick={() => setMobileOpen(false)}
                    className="block py-4 text-white font-semibold tracking-wider cursor-pointer border-b"
                    style={{ fontFamily: 'Montserrat', fontSize: '0.875rem', letterSpacing: '0.12em', borderColor: 'rgba(201,168,76,0.12)' }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-8 flex flex-col gap-3">
                <a
                  href="tel:+917988224583"
                  className="btn-outline w-full text-center"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                >
                  <FiPhone size={14} />
                  Call Now
                </a>
                <a
                  href="https://wa.me/917988224583"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full"
                >
                  <FaWhatsapp size={14} />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
