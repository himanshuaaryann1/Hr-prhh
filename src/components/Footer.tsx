import React from 'react';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp, FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ background: '#060912', borderTop: '1px solid rgba(201,168,76,0.12)', position: 'relative', overflow: 'hidden' }}>
      {/* Gold glow */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.5) 50%, transparent)' }} />

      {/* CTA Banner */}
      <div style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.08) 0%, rgba(201,168,76,0.03) 100%)', borderBottom: '1px solid rgba(201,168,76,0.1)', padding: '48px 0' }}>
        <div className="container-luxury">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-white mb-2" style={{ fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: 600 }}>
                Ready to Find Your <span className="gold-text">Perfect Property?</span>
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                Call us today or send a WhatsApp. We respond within minutes.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="tel:+917988224583" className="btn-gold">
                <FiPhone size={14} />
                Call Now
              </a>
              <a
                href="https://wa.me/917988224583"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  background: 'rgba(37,211,102,0.12)', border: '1px solid rgba(37,211,102,0.35)',
                  color: '#25D366', padding: '13px 24px', fontSize: '0.72rem',
                  fontFamily: 'Montserrat', letterSpacing: '0.08em', textTransform: 'uppercase',
                  textDecoration: 'none', fontWeight: 700, transition: 'all 0.3s ease',
                  whiteSpace: 'nowrap',
                }}
              >
                <FaWhatsapp size={16} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-luxury py-16">
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '48px' }}
          className="footer-grid"
        >
          {/* Column 1: Brand */}
          <div>
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4">
              <div style={{
                width: '32px', height: '32px', minWidth: '32px',
                background: 'linear-gradient(135deg, #a07830 0%, #c9a84c 50%, #e8c97a 100%)',
                clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
              }} />
              <div>
                <div style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '0.15em', color: 'white' }}>
                  THAKRAL
                </div>
                <div className="gold-text" style={{ fontFamily: 'Montserrat', fontWeight: 600, fontSize: '0.5rem', letterSpacing: '0.18em' }}>
                  REAL ESTATE & CONSTRUCTION
                </div>
              </div>
            </div>

            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem', lineHeight: 1.8, marginBottom: '20px' }}>
              Panipat's premier real estate destination. Helping families, investors, and businesses 
              find premium property opportunities since 2004.
            </p>

            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: <FaFacebookF size={14} />, href: '#' },
                { icon: <FaInstagram size={14} />, href: '#' },
                { icon: <FaWhatsapp size={14} />, href: 'https://wa.me/917988224583' },
                { icon: <FaYoutube size={14} />, href: '#' },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target={s.href !== '#' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  style={{
                    width: '36px', height: '36px',
                    border: '1px solid rgba(201,168,76,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    background: 'transparent',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#c9a84c';
                    e.currentTarget.style.color = '#c9a84c';
                    e.currentTarget.style.background = 'rgba(201,168,76,0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(201,168,76,0.2)';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Properties */}
          <div>
            <h4 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.18em', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '20px' }}>
              Properties
            </h4>
            <div className="flex flex-col gap-3">
              {['Residential Homes', 'Premium Villas', 'Builder Floors', 'Commercial Properties', 'Investment Properties', 'Retail Shops', 'Premium Plots', 'Agricultural Land'].map((item) => (
                <a key={item} href="#" className="footer-link" style={{ fontSize: '0.8rem' }}>{item}</a>
              ))}
            </div>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.18em', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '20px' }}>
              Construction Services
            </h4>
            <div className="flex flex-col gap-3">
              {['Residential Construction', 'Commercial Construction', 'Turnkey Projects', 'Architecture Planning', 'Renovation', 'Interior Development', 'Project Management', 'Construction Consultation'].map((item) => (
                <a key={item} href="#" className="footer-link" style={{ fontSize: '0.8rem' }}>{item}</a>
              ))}
            </div>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.18em', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '20px' }}>
              Contact Us
            </h4>

            <div className="flex flex-col gap-5">
              <a href="tel:+917988224583" style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', textDecoration: 'none' }}>
                <FiPhone size={14} color="rgba(201,168,76,0.6)" style={{ marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <div style={{ color: 'white', fontSize: '0.85rem', fontWeight: 600, marginBottom: '2px' }}>+91 79882 24583</div>
                  <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.72rem' }}>Mon – Sat: 9 AM – 7 PM</div>
                </div>
              </a>

              <a href="mailto:vikasproperties42@gmail.com" style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', textDecoration: 'none' }}>
                <FiMail size={14} color="rgba(201,168,76,0.6)" style={{ marginTop: '3px', flexShrink: 0 }} />
                <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.78rem', wordBreak: 'break-all', lineHeight: 1.5 }}>
                  vikasproperties42@gmail.com
                </div>
              </a>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <FiMapPin size={14} color="rgba(201,168,76,0.6)" style={{ marginTop: '3px', flexShrink: 0 }} />
                <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.78rem', lineHeight: 1.7 }}>
                  Near Mandir Road, Geeta Colony,<br />
                  Panipat, Haryana, India
                </div>
              </div>
            </div>

            {/* Areas */}
            <div style={{ marginTop: '20px' }}>
              <p style={{ fontFamily: 'Montserrat', fontSize: '0.62rem', letterSpacing: '0.12em', color: 'rgba(201,168,76,0.6)', textTransform: 'uppercase', marginBottom: '10px', fontWeight: 700 }}>
                Service Areas
              </p>
              <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.75rem', lineHeight: 1.8 }}>
                Geeta Colony · Model Town · HUDA · TDI City · Ansal · Eldeco · GT Road · Railway Road
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: '1px solid rgba(201,168,76,0.08)', padding: '20px 0' }}>
        <div className="container-luxury flex flex-wrap items-center justify-between gap-4">
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.72rem', fontFamily: 'Montserrat' }}>
            © {currentYear} Thakral Real Estate & Construction. All rights reserved. | Panipat, Haryana
          </p>
          <div className="flex gap-4">
            {['Privacy Policy', 'Terms of Service', 'Disclaimer'].map((link) => (
              <a key={link} href="#" className="footer-link" style={{ fontSize: '0.72rem' }}>
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 32px !important;
          }
        }
        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
