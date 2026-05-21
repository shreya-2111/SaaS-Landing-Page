import { motion } from 'framer-motion';

const FeatureCard = ({ icon: Icon, title, description, color = 'var(--primary)' }) => {
  return (
    <motion.div
      whileHover={{ 
        y: -8, 
        borderColor: color,
        boxShadow: `0 15px 30px -10px ${color}1a` 
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{
        padding: '2.5rem 2rem',
        borderRadius: '20px',
        background: 'var(--card-bg)',
        border: '1px solid var(--card-border)',
        textAlign: 'left',
        cursor: 'pointer',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
      }}
    >
      {/* Decorative corner glow */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '60px',
          height: '60px',
          background: `radial-gradient(circle, ${color}0c 0%, transparent 70%)`,
          pointerEvents: 'none'
        }}
      />

      {/* Icon Container */}
      <div 
        style={{
          width: '3.25rem',
          height: '3.25rem',
          borderRadius: '12px',
          background: `rgba(15, 23, 42, 0.02)`,
          border: '1px solid rgba(15, 23, 42, 0.04)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: color,
          boxShadow: `inset 0 1px 1px rgba(255,255,255,0.8)`,
          transition: 'all 0.3s ease',
        }}
        className="feature-icon-box"
      >
        <Icon size={24} />
      </div>

      {/* Card Content */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <h3 style={{ fontSize: '1.35rem', fontWeight: 600, letterSpacing: '-0.3px' }}>{title}</h3>
        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          {description}
        </p>
      </div>

      <style>{`
        div:hover .feature-icon-box {
          background: ${color}0d !important;
          border-color: ${color}33 !important;
          transform: scale(1.05);
        }
      `}</style>
    </motion.div>
  );
};

export default FeatureCard;
