import { motion } from 'framer-motion';
import { FiArrowRight, FiZap } from 'react-icons/fi';

const CTASection = () => {
  return (
    <section style={{ padding: '6rem 0 10rem 0', position: 'relative', overflow: 'hidden' }}>
      {/* Background glow effects */}
      <div className="glow-bg" style={{ '--glow-color': 'rgba(79, 70, 229, 0.12)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '600px' }} />

      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1] }}
          className="glass cta-container"
          style={{
            maxWidth: '1000px',
            margin: '0 auto',
            padding: '5rem 3rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2rem',
            border: '1px solid var(--card-border)',
            boxShadow: '0 30px 60px -15px rgba(79, 70, 229, 0.12), 0 10px 20px -5px rgba(15, 23, 42, 0.04)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Inner mesh lines */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: 'radial-gradient(rgba(15, 23, 42, 0.04) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            pointerEvents: 'none',
            zIndex: 1
          }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', zIndex: 2, maxWidth: '650px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.2em', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <FiZap /> Ready to accelerate?
            </span>
            <h2 style={{ fontSize: 'clamp(2.25rem, 4vw, 3.25rem)', letterSpacing: '-1.5px', lineHeight: 1.15 }}>
              Supercharge Your Workflow and Start Scaling Today
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
              Join thousands of hyper-growth teams building future-proof pipelines. Get setup in less than 5 minutes.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', position: 'relative', zIndex: 2 }}>
            <button className="btn btn-accent" style={{ padding: '0.9rem 2.2rem', fontSize: '1rem' }}>
              Get Started for Free <FiArrowRight size={18} />
            </button>
            <button className="btn btn-secondary" style={{ padding: '0.9rem 2.2rem', fontSize: '1rem' }}>
              Schedule Call
            </button>
          </div>
        </motion.div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .cta-container {
            padding: 3.5rem 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default CTASection;
