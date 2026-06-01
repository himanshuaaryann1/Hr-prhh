import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiArrowRight } from 'react-icons/fi';

const constructionServices = [
  { icon: '🏠', title: 'Residential Construction', desc: 'Premium homes built to last generations with finest materials and craftsmanship.' },
  { icon: '🏢', title: 'Commercial Construction', desc: 'Office spaces, retail complexes, and commercial developments for maximum ROI.' },
  { icon: '🔑', title: 'Turnkey Projects', desc: 'Complete end-to-end project delivery. You hand over the keys, we handle everything.' },
  { icon: '📐', title: 'Architecture Planning', desc: 'Expert architectural design and space planning by experienced professionals.' },
  { icon: '🔨', title: 'Renovation & Remodeling', desc: 'Transform existing spaces into premium modern environments.' },
  { icon: '🎨', title: 'Interior Development', desc: 'Luxury interior design and execution aligned with international standards.' },
  { icon: '📊', title: 'Project Management', desc: 'Professional oversight ensuring on-time, on-budget project completion.' },
  { icon: '🤝', title: 'Construction Consultation', desc: 'Expert advice on materials, contractors, timelines, and cost optimization.' },
];

const processSteps = [
  { number: '01', title: 'Consultation', desc: 'Understanding your vision, requirements and budget.' },
  { number: '02', title: 'Planning', desc: 'Detailed project planning, timeline, and resource allocation.' },
  { number: '03', title: 'Design', desc: 'Architectural design, structural drawings, and approvals.' },
  { number: '04', title: 'Construction', desc: 'Ground breaking with premium materials and skilled teams.' },
  { number: '05', title: 'Quality Inspection', desc: 'Rigorous quality checks at every phase of construction.' },
  { number: '06', title: 'Final Delivery', desc: 'Handover of your completed dream project.' },
];

const Construction: React.FC = () => {
  const { ref: heroRef, inView: heroInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: servicesRef, inView: servicesInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: processRef, inView: processInView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <>
      {/* Construction Hero Banner */}
      <section
        id="construction"
        className="section-pad"
        style={{ background: 'var(--navy-mid)', position: 'relative', overflow: 'hidden' }}
        ref={heroRef}
      >
        <div className="bg-grid absolute inset-0 pointer-events-none" />
        
        {/* Background Image */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.pexels.com/photos/8961260/pexels-photo-8961260.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400"
            alt="Construction Site"
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.08 }}
          />
        </div>

        <div className="container-luxury relative z-10">
          <div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '80px', alignItems: 'center' }}
            className="construction-hero-grid"
          >
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9 }}
            >
              <div className="section-label">Construction Division</div>
              <h2 className="font-serif text-white mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 600, lineHeight: 1.1 }}>
                Building the Future
                <br />
                <span className="gold-text">of Panipat</span>
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.9, fontSize: '0.95rem', marginBottom: '20px' }}>
                Beyond property transactions, we create homes, commercial spaces, 
                and developments built for generations. Our construction division 
                brings your vision to life with precision engineering and premium craftsmanship.
              </p>
              <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.9, fontSize: '0.95rem', marginBottom: '32px' }}>
                Led by Mr. Arnav Thakral, our construction team combines modern 
                technology with traditional excellence to deliver projects that 
                stand the test of time.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                <a href="#construction-form" className="btn-gold">
                  Start Your Project <FiArrowRight size={14} />
                </a>
                <a href="tel:+917988224583" className="btn-outline">
                  Discuss Requirements
                </a>
              </div>

              {/* Mini Stats */}
              <div className="flex flex-wrap gap-6">
                {[
                  { val: '200+', label: 'Projects Completed' },
                  { val: '15+', label: 'Years in Construction' },
                  { val: '100%', label: 'On-Time Delivery' },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="gold-text font-serif" style={{ fontSize: '1.75rem', fontWeight: 700, lineHeight: 1 }}>
                      {s.val}
                    </div>
                    <div style={{ fontFamily: 'Montserrat', fontSize: '0.62rem', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginTop: '4px' }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Images */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.2 }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}
            >
              <div style={{ overflow: 'hidden', borderRadius: '2px', minHeight: '220px', aspectRatio: '16/9' }}>
                <img
                  src="https://images.pexels.com/photos/8961146/pexels-photo-8961146.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=480&w=400"
                  alt="Construction Team"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }}
                  className="hover-scale"
                  loading="lazy"
                />
              </div>
              <div style={{ overflow: 'hidden', borderRadius: '2px', minHeight: '220px', aspectRatio: '16/9', marginTop: '16px' }}>
                <img
                  src="https://images.pexels.com/photos/8961065/pexels-photo-8961065.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=480&w=400"
                  alt="Construction Engineers"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }}
                  className="hover-scale"
                  loading="lazy"
                />
              </div>
              <div style={{ overflow: 'hidden', borderRadius: '2px', minHeight: '220px', aspectRatio: '16/9' }}>
                <img
                  src="https://images.pexels.com/photos/37121404/pexels-photo-37121404.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400"
                  alt="Construction Site"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }}
                  className="hover-scale"
                  loading="lazy"
                />
              </div>
              <div style={{ overflow: 'hidden', borderRadius: '2px', minHeight: '220px', aspectRatio: '16/9', marginTop: '16px' }}>
                <img
                  src="https://images.pexels.com/photos/8961130/pexels-photo-8961130.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400"
                  alt="Project Planning"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }}
                  className="hover-scale"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </div>

        <style>{`
          .construction-hero-grid {
            /* default 2 columns */
          }
          @media (max-width: 900px) {
            .construction-hero-grid {
              grid-template-columns: 1fr !important;
              gap: 40px !important;
            }
          }
          .hover-scale:hover { transform: scale(1.05); }
        `}</style>
      </section>

      {/* Construction Services */}
      <section
        className="section-pad"
        style={{ background: 'var(--navy)', position: 'relative' }}
        ref={servicesRef}
      >
        <div className="bg-dots absolute inset-0 pointer-events-none" />
        <div className="container-luxury relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={servicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <div className="section-label justify-center" style={{ justifyContent: 'center' }}>
              What We Build
            </div>
            <h2 className="font-serif text-white" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', fontWeight: 600 }}>
              Construction <span className="gold-text">Services</span>
            </h2>
          </motion.div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
              gap: '20px',
            }}
          >
            {constructionServices.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={servicesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="service-card"
              >
                <div style={{ fontSize: '2rem', marginBottom: '14px' }}>{service.icon}</div>
                <h4 className="text-white mb-3" style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: '0.875rem', letterSpacing: '0.04em' }}>
                  {service.title}
                </h4>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', lineHeight: 1.7 }}>
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Construction Process */}
      <section
        className="section-pad"
        style={{ background: 'var(--navy-mid)', position: 'relative' }}
        ref={processRef}
      >
        <div className="container-luxury relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={processInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <div className="section-label justify-center" style={{ justifyContent: 'center' }}>
              Our Process
            </div>
            <h2 className="font-serif text-white" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', fontWeight: 600 }}>
              How We <span className="gold-text">Build</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', maxWidth: '480px', margin: '16px auto 0', lineHeight: 1.8, fontSize: '0.9rem' }}>
              A streamlined, transparent process from first consultation to final handover.
            </p>
          </motion.div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))',
              gap: '20px',
              position: 'relative',
            }}
          >
            {/* Timeline connector - desktop only */}
            <div
              className="hidden lg:block"
              style={{
                position: 'absolute',
                top: '32px',
                left: '8%',
                right: '8%',
                height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4) 20%, rgba(201,168,76,0.4) 80%, transparent)',
                zIndex: 0,
              }}
            />

            {processSteps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                animate={processInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="process-step text-center"
                style={{ position: 'relative', zIndex: 1 }}
              >
                <div className="step-number">
                  {step.number}
                </div>
                <h4 className="text-white mb-2" style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {step.title}
                </h4>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', lineHeight: 1.65 }}>
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Construction;
