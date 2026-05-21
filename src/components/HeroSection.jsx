import { motion } from 'framer-motion';
import { FiArrowRight, FiActivity, FiTrendingUp, FiCpu, FiPlay } from 'react-icons/fi';

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const cardFloatingVariants = (yOffset) => ({
    animate: {
      y: [yOffset, -yOffset, yOffset],
      transition: {
        duration: 5,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut"
      }
    }
  });

  return (
    <section style={{ overflow: 'hidden', paddingBottom: '4rem', minHeight: '85vh', display: 'flex', alignItems: 'center' }}>
      {/* Background glow effects */}
      <div className="glow-bg" style={{ '--glow-color': 'rgba(79, 70, 229, 0.08)', top: '-10%', left: '10%' } } />
      <div className="glow-bg" style={{ '--glow-color': 'rgba(14, 165, 233, 0.06)', bottom: '10%', right: '10%' } } />

      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            position: 'relative',
            zIndex: 10,
            maxWidth: '900px',
            margin: '0 auto'
          }}
        >
          {/* Tagline */}
          <motion.div
            variants={itemVariants}
            className="glass"
            style={{
              padding: '0.4rem 1.2rem',
              borderRadius: '9999px',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: 'var(--primary)',
              border: '1px solid rgba(79, 70, 229, 0.15)',
              marginBottom: '2rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'rgba(79, 70, 229, 0.05)'
            }}
          >
            <FiCpu className="pulse" /> AI-Powered Automation Platform v2.0
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              lineHeight: 1.1,
              letterSpacing: '-1.5px',
              marginBottom: '1.5rem',
              fontWeight: 800
            }}
          >
            Automate Your Operations with <br />
            <span className="text-gradient-purple-cyan">Next-Gen Intelligence</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              color: 'var(--text-secondary)',
              maxWidth: '650px',
              marginBottom: '3rem',
              lineHeight: 1.5
            }}
          >
            Empower your team with a complete automation stack. Build flows, gain deep insights, and synchronize your systems in real-time, all backed by enterprise-grade security.
          </motion.p>

          {/* Actions */}
          <motion.div
            variants={itemVariants}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              justifyContent: 'center',
              marginBottom: '5rem'
            }}
          >
            <button className="btn btn-primary" style={{ padding: '0.9rem 2.2rem', fontSize: '1rem' }}>
              Start for Free <FiArrowRight size={18} />
            </button>
            <button className="btn btn-secondary" style={{ padding: '0.9rem 2.2rem', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{
                width: '1.5rem',
                height: '1.5rem',
                borderRadius: '50%',
                background: 'rgba(79, 70, 229, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary)'
              }}><FiPlay size={10} style={{ marginLeft: '1.5px' }} /></span> Watch Demo
            </button>
          </motion.div>

          {/* Floating UI Elements Showcase */}
          <motion.div
            variants={itemVariants}
            className="floating-cards-container"
            style={{
              width: '100%',
              position: 'relative',
              height: '100px',
              marginTop: '-2rem',
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            {/* Card 1: Active Users */}
            <motion.div
              variants={cardFloatingVariants(8)}
              animate="animate"
              className="glass floating-card-left"
              style={{
                position: 'absolute',
                left: '5%',
                top: '-40px',
                padding: '1rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                boxShadow: '0 20px 40px rgba(79, 70, 229, 0.08), 0 1px 3px rgba(0, 0, 0, 0.02)',
                zIndex: 2,
                cursor: 'pointer'
              }}
              whileHover={{ scale: 1.05 }}
            >
              <div style={{
                background: 'rgba(79, 70, 229, 0.08)',
                color: 'var(--primary)',
                width: '2.5rem',
                height: '2.5rem',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <FiActivity size={20} />
              </div>
              <div style={{ textAlign: 'left' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Live Analytics</span>
                <h4 style={{ fontSize: '1.1rem', margin: 0, fontWeight: 700, color: 'var(--text-main)' }}>24.8k Users</h4>
              </div>
            </motion.div>

            {/* Card 2: Revenue growth */}
            <motion.div
              variants={cardFloatingVariants(12)}
              animate="animate"
              className="glass floating-card-right"
              style={{
                position: 'absolute',
                right: '5%',
                top: '-60px',
                padding: '1rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                boxShadow: '0 20px 40px rgba(14, 165, 233, 0.08), 0 1px 3px rgba(0, 0, 0, 0.02)',
                zIndex: 2,
                cursor: 'pointer'
              }}
              whileHover={{ scale: 1.05 }}
            >
              <div style={{
                background: 'rgba(14, 165, 233, 0.08)',
                color: 'var(--accent)',
                width: '2.5rem',
                height: '2.5rem',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <FiTrendingUp size={20} />
              </div>
              <div style={{ textAlign: 'left' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>MRR Growth</span>
                <h4 style={{ fontSize: '1.1rem', margin: 0, fontWeight: 700, color: 'var(--text-main)' }}>+$14,240 <span style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: 600 }}>+12%</span></h4>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        .pulse {
          animation: pulse-glow 2s infinite ease-in-out;
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
        }
        @media (max-width: 768px) {
          .floating-cards-container {
            height: auto !important;
            flex-direction: column !important;
            align-items: center !important;
            gap: 1rem !important;
            margin-top: 1.5rem !important;
          }
          .floating-card-left, .floating-card-right {
            position: static !important;
            width: 100% !important;
            max-width: 280px !important;
            transform: none !important;
            box-shadow: 0 10px 25px rgba(15, 23, 42, 0.05) !important;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
