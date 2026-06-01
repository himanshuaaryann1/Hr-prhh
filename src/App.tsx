import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBarResponsive from './components/TrustBarResponsive';
import Properties from './components/Properties';
import FeaturedProperties from './components/FeaturedProperties';
import WhyInvest from './components/WhyInvest';
import InvestCTA from './components/InvestCTA';
import About from './components/About';
import Leadership from './components/Leadership';
import Construction from './components/Construction';
import ConstructionForm from './components/ConstructionForm';
import ServiceAreas from './components/ServiceAreas';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Loading screen component
const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#0a0e1a',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
      }}
    >
      {/* Hexagon Logo */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        style={{ marginBottom: '32px' }}
      >
        <div style={{
          width: '72px',
          height: '72px',
          background: 'linear-gradient(135deg, #a07830 0%, #c9a84c 50%, #e8c97a 100%)',
          clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
          margin: '0 auto 20px',
        }} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          style={{ textAlign: 'center' }}
        >
          <div style={{
            fontFamily: 'Montserrat',
            fontWeight: 800,
            fontSize: '1.4rem',
            letterSpacing: '0.25em',
            color: 'white',
          }}>
            THAKRAL
          </div>
          <div style={{
            fontFamily: 'Montserrat',
            fontWeight: 600,
            fontSize: '0.55rem',
            letterSpacing: '0.22em',
            background: 'linear-gradient(135deg, #e8c97a 0%, #c9a84c 50%, #a07830 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginTop: '4px',
          }}>
            REAL ESTATE & CONSTRUCTION
          </div>
        </motion.div>
      </motion.div>

      {/* Loading Bar */}
      <motion.div
        style={{
          width: '200px',
          height: '1px',
          background: 'rgba(201,168,76,0.15)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '0%' }}
          transition={{ duration: 1.8, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, transparent, #c9a84c, #e8c97a)',
          }}
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        style={{
          fontFamily: 'Montserrat',
          fontSize: '0.6rem',
          letterSpacing: '0.25em',
          color: 'rgba(201,168,76,0.5)',
          textTransform: 'uppercase',
          marginTop: '16px',
        }}
      >
        Panipat's Premier Real Estate
      </motion.p>
    </motion.div>
  );
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen key="loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          style={{ background: '#0a0e1a', overflowX: 'hidden', width: '100%' }}
        >
          {/* Navigation */}
          <Navbar />

          {/* Main Content */}
          <main style={{ overflowX: 'hidden', width: '100%' }}>
            {/* 1. Hero */}
            <Hero />

            {/* 2. Trust Bar - Stats */}
            <TrustBarResponsive />

            {/* 3. Property First - Main Properties Grid */}
            <Properties />

            {/* 4. Featured Properties - Cinematic Cards */}
            <FeaturedProperties />

            {/* 5. Why Invest With Thakral */}
            <WhyInvest />

            {/* 5b. Investment CTA Banner */}
            <InvestCTA />

            {/* 6. About Thakral */}
            <About />

            {/* 7. Leadership */}
            <Leadership />

            {/* 8. Construction Division + Services + Process */}
            <Construction />

            {/* 9. Construction Lead Form */}
            <ConstructionForm />

            {/* 10. Service Areas */}
            <ServiceAreas />

            {/* 11. Client Testimonials */}
            <Testimonials />

            {/* 12. Contact Section */}
            <Contact />
          </main>

          {/* Footer */}
          <Footer />

          {/* WhatsApp Float Button */}
          <a
            href="https://wa.me/917988224583"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-float"
            aria-label="Chat on WhatsApp"
          >
            <FaWhatsapp size={28} color="white" />
          </a>
        </motion.div>
      )}
    </>
  );
};

export default App;
