import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiPhone, FiMail, FiMapPin, FiSend, FiCheck } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const propertyTypes = [
  'Residential Property',
  'Commercial Property',
  'Investment Property',
  'Premium Plot',
  'Agricultural Land',
  'Builder Floor',
  'Villa',
  'Other',
];

const Contact: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    propertyType: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `*Property Inquiry - Thakral Real Estate*%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AEmail: ${form.email}%0AProperty Type: ${form.propertyType}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/917988224583?text=${msg}`, '_blank');
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="section-pad"
      style={{ background: 'var(--navy-light)', position: 'relative', overflow: 'hidden' }}
      ref={ref}
    >
      <div className="bg-dots absolute inset-0 pointer-events-none" />

      {/* Gold radial glow */}
      <div className="absolute pointer-events-none" style={{
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
      }} />

      <div className="container-luxury relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="section-label justify-center" style={{ justifyContent: 'center' }}>
            Get In Touch
          </div>
          <h2 className="font-serif text-white mb-4" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', fontWeight: 600 }}>
            Start Your Property
            <br />
            <span className="gold-text">Journey Today</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', maxWidth: '480px', margin: '0 auto', lineHeight: 1.8, fontSize: '0.9rem' }}>
            Whether buying, selling, investing, or building — our experts are ready to guide you.
          </p>
        </motion.div>

        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px' }}
          className="contact-main-grid"
        >
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="contact-info-col"
          >
            <h3 className="font-serif text-white mb-8" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
              Contact Information
            </h3>

            {/* Contact Items */}
            <div className="flex flex-col gap-6 mb-8">
              <a
                href="tel:+917988224583"
                className="flex items-start gap-4 text-decoration-none group"
                style={{ textDecoration: 'none' }}
              >
                <div className="contact-icon">
                  <FiPhone size={18} />
                </div>
                <div>
                  <p style={{ fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.15em', color: 'rgba(201,168,76,0.7)', textTransform: 'uppercase', marginBottom: '4px', fontWeight: 700 }}>
                    Call Us
                  </p>
                  <p style={{ color: 'white', fontSize: '1rem', fontWeight: 600 }}>+91 79882 24583</p>
                  <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', marginTop: '2px' }}>Mon – Sat: 9 AM – 7 PM</p>
                </div>
              </a>

              <a
                href="https://wa.me/917988224583"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4"
                style={{ textDecoration: 'none' }}
              >
                <div style={{
                  width: '48px', height: '48px', minWidth: '48px',
                  background: 'rgba(37,211,102,0.1)',
                  border: '1px solid rgba(37,211,102,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#25D366', flexShrink: 0,
                }}>
                  <FaWhatsapp size={20} />
                </div>
                <div>
                  <p style={{ fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.15em', color: 'rgba(37,211,102,0.7)', textTransform: 'uppercase', marginBottom: '4px', fontWeight: 700 }}>
                    WhatsApp
                  </p>
                  <p style={{ color: 'white', fontSize: '1rem', fontWeight: 600 }}>+91 79882 24583</p>
                  <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', marginTop: '2px' }}>Available 24/7 for inquiries</p>
                </div>
              </a>

              <a
                href="mailto:vikasproperties42@gmail.com"
                className="flex items-start gap-4"
                style={{ textDecoration: 'none' }}
              >
                <div className="contact-icon">
                  <FiMail size={18} />
                </div>
                <div>
                  <p style={{ fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.15em', color: 'rgba(201,168,76,0.7)', textTransform: 'uppercase', marginBottom: '4px', fontWeight: 700 }}>
                    Email
                  </p>
                  <p style={{ color: 'white', fontSize: '0.875rem', fontWeight: 600, wordBreak: 'break-all' }}>vikasproperties42@gmail.com</p>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="contact-icon">
                  <FiMapPin size={18} />
                </div>
                <div>
                  <p style={{ fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.15em', color: 'rgba(201,168,76,0.7)', textTransform: 'uppercase', marginBottom: '4px', fontWeight: 700 }}>
                    Visit Us
                  </p>
                  <p style={{ color: 'white', fontSize: '0.875rem', fontWeight: 600, lineHeight: 1.6 }}>
                    Near Mandir Road,<br />
                    Geeta Colony, Panipat,<br />
                    Haryana, India
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-col gap-3">
              <a href="tel:+917988224583" className="btn-gold">
                <FiPhone size={14} />
                Call Now
              </a>
              <a
                href="https://wa.me/917988224583"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  background: 'rgba(37,211,102,0.12)',
                  border: '1px solid rgba(37,211,102,0.4)',
                  color: '#25D366',
                  padding: '13px 24px',
                  fontSize: '0.72rem',
                  fontFamily: 'Montserrat',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  fontWeight: 700,
                  transition: 'all 0.3s ease',
                }}
              >
                <FaWhatsapp size={16} />
                WhatsApp Us
              </a>
            </div>
          </motion.div>

          {/* Middle & Right: Form (spans 2 columns) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            style={{ gridColumn: 'span 2' }}
            className="contact-form-col"
          >
            <div className="glass-card gold-glow" style={{ padding: '40px', borderRadius: '2px' }}>
              {submitted ? (
                <div className="text-center py-12">
                  <div style={{
                    width: '72px', height: '72px', borderRadius: '50%',
                    background: 'rgba(201,168,76,0.1)', border: '2px solid var(--gold)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 20px',
                  }}>
                    <FiCheck size={28} color="#c9a84c" />
                  </div>
                  <h3 className="text-white font-serif mb-3" style={{ fontSize: '1.5rem' }}>Thank You!</h3>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', lineHeight: 1.7 }}>
                    Your inquiry has been submitted. Our team will call you within 2 hours during business hours.
                  </p>
                  <button onClick={() => setSubmitted(false)} className="btn-outline mt-6">
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 className="font-serif text-white mb-2" style={{ fontSize: '1.4rem', fontWeight: 600 }}>
                    Property Inquiry
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem', marginBottom: '24px', fontFamily: 'Montserrat' }}>
                    Fill out the form and we'll call you back within 2 hours.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '16px' }} className="contact-form-grid">
                    <div>
                      <label style={{ display: 'block', fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.12em', color: 'rgba(201,168,76,0.7)', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 700 }}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your full name"
                        className="luxury-input"
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.12em', color: 'rgba(201,168,76,0.7)', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 700 }}>
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="+91 XXXXX XXXXX"
                        className="luxury-input"
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '16px' }} className="contact-form-grid">
                    <div>
                      <label style={{ display: 'block', fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.12em', color: 'rgba(201,168,76,0.7)', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 700 }}>
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="luxury-input"
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.12em', color: 'rgba(201,168,76,0.7)', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 700 }}>
                        Property Interest *
                      </label>
                      <select
                        name="propertyType"
                        value={form.propertyType}
                        onChange={handleChange}
                        required
                        className="luxury-input"
                      >
                        <option value="">Select property type</option>
                        {propertyTypes.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div style={{ marginBottom: '24px' }}>
                    <label style={{ display: 'block', fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.12em', color: 'rgba(201,168,76,0.7)', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 700 }}>
                      Your Requirements
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us your requirements — location preference, budget range, timeline, etc."
                      rows={5}
                      className="luxury-input"
                      style={{ resize: 'none' }}
                    />
                  </div>

                  <button type="submit" className="btn-gold w-full">
                    <FiSend size={14} />
                    Send Property Inquiry
                  </button>

                  <div className="flex items-center justify-center gap-6 mt-4">
                    <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem', fontFamily: 'Montserrat' }}>
                      🔒 Your data is 100% secure
                    </span>
                    <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem', fontFamily: 'Montserrat' }}>
                      ⚡ 2-hour callback guarantee
                    </span>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .contact-main-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .contact-form-col {
            grid-column: span 1 !important;
          }
          .contact-info-col {
            grid-column: span 2 !important;
          }
        }
        @media (max-width: 700px) {
          .contact-main-grid {
            grid-template-columns: 1fr !important;
          }
          .contact-form-col {
            grid-column: span 1 !important;
          }
          .contact-info-col {
            grid-column: span 1 !important;
          }
          .contact-form-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
