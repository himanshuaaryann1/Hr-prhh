import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiSend, FiCheck } from 'react-icons/fi';

const projectTypes = [
  'Residential Home',
  'Commercial Building',
  'Turnkey Project',
  'Renovation',
  'Interior Development',
  'Architecture Planning',
  'Industrial Construction',
  'Other',
];

const budgetRanges = [
  'Under ₹20 Lakhs',
  '₹20 – ₹50 Lakhs',
  '₹50 Lakhs – ₹1 Crore',
  '₹1 – ₹2 Crore',
  '₹2 – ₹5 Crore',
  '₹5 Crore+',
];

const ConstructionForm: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: '',
    budget: '',
    location: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Compose WhatsApp message
    const msg = `*Construction Inquiry - Thakral*%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AEmail: ${form.email}%0AProject Type: ${form.projectType}%0ABudget: ${form.budget}%0ALocation: ${form.location}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/917988224583?text=${msg}`, '_blank');
    setSubmitted(true);
  };

  return (
    <section
      id="construction-form"
      className="section-pad"
      style={{ background: 'var(--navy-light)', position: 'relative', overflow: 'hidden' }}
      ref={ref}
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src="https://images.pexels.com/photos/8961071/pexels-photo-8961071.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400"
          alt="Construction Background"
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.05 }}
        />
      </div>
      <div className="bg-grid absolute inset-0 pointer-events-none" />

      <div className="container-luxury relative z-10">
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '80px', alignItems: 'center' }}
          className="construction-form-grid"
        >
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label">Start Your Project</div>
            <h2 className="font-serif text-white mb-6" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.75rem)', fontWeight: 600, lineHeight: 1.15 }}>
              Let's Build Your
              <br />
              <span className="gold-text">Dream Project</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.9, fontSize: '0.95rem', marginBottom: '32px' }}>
              Tell us about your construction requirements and our expert team 
              will connect with you within 24 hours to discuss your project in detail.
            </p>

            {/* Benefits */}
            <div className="flex flex-col gap-4">
              {[
                { icon: '⚡', title: 'Quick Response', desc: 'We respond within 24 hours' },
                { icon: '🏗️', title: 'Expert Consultation', desc: 'Free initial site visit & assessment' },
                { icon: '📋', title: 'Transparent Quotation', desc: 'Detailed breakdowns, no hidden costs' },
                { icon: '🛡️', title: 'Quality Guarantee', desc: '10-year structural warranty on all projects' },
              ].map((b) => (
                <div key={b.title} className="flex items-start gap-4">
                  <div style={{ fontSize: '1.4rem', minWidth: '28px' }}>{b.icon}</div>
                  <div>
                    <h4 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: '0.8rem', color: 'white', marginBottom: '2px', letterSpacing: '0.04em' }}>
                      {b.title}
                    </h4>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem' }}>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div
              className="glass-card gold-glow"
              style={{ padding: '40px', borderRadius: '2px' }}
            >
              {submitted ? (
                <div className="text-center py-12">
                  <div style={{
                    width: '72px',
                    height: '72px',
                    borderRadius: '50%',
                    background: 'rgba(201,168,76,0.1)',
                    border: '2px solid var(--gold)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                  }}>
                    <FiCheck size={28} color="#c9a84c" />
                  </div>
                  <h3 className="text-white font-serif mb-3" style={{ fontSize: '1.5rem' }}>Inquiry Submitted!</h3>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', lineHeight: 1.7 }}>
                    Thank you for your construction inquiry. Our team will connect with you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-outline mt-6"
                  >
                    Submit Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 className="font-serif text-white mb-6" style={{ fontSize: '1.4rem', fontWeight: 600 }}>
                    Construction Inquiry
                  </h3>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px', marginBottom: '14px' }} className="form-grid-2">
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
                        placeholder="Your name"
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

                  <div style={{ marginBottom: '14px' }}>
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

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px', marginBottom: '14px' }} className="form-grid-2">
                    <div>
                      <label style={{ display: 'block', fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.12em', color: 'rgba(201,168,76,0.7)', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 700 }}>
                        Project Type *
                      </label>
                      <select
                        name="projectType"
                        value={form.projectType}
                        onChange={handleChange}
                        required
                        className="luxury-input"
                      >
                        <option value="">Select type</option>
                        {projectTypes.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.12em', color: 'rgba(201,168,76,0.7)', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 700 }}>
                        Budget Range *
                      </label>
                      <select
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        required
                        className="luxury-input"
                      >
                        <option value="">Select budget</option>
                        {budgetRanges.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.12em', color: 'rgba(201,168,76,0.7)', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 700 }}>
                      Project Location *
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      required
                      placeholder="Colony / Sector / Area, Panipat"
                      className="luxury-input"
                    />
                  </div>

                  <div style={{ marginBottom: '24px' }}>
                    <label style={{ display: 'block', fontFamily: 'Montserrat', fontSize: '0.65rem', letterSpacing: '0.12em', color: 'rgba(201,168,76,0.7)', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 700 }}>
                      Project Details
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project requirements..."
                      rows={4}
                      className="luxury-input"
                      style={{ resize: 'none' }}
                    />
                  </div>

                  <button type="submit" className="btn-gold w-full">
                    <FiSend size={14} />
                    Submit Construction Inquiry
                  </button>

                  <p style={{ textAlign: 'center', marginTop: '12px', color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem', fontFamily: 'Montserrat' }}>
                    Your information is confidential and secure.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .construction-form-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .form-grid-2 {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default ConstructionForm;
