import { motion } from 'framer-motion';
import { SiStripe, SiLinear, SiVercel, SiFramer, SiSlack } from 'react-icons/si';

const TrustedBy = () => {
  const brands = [
    {
      name: 'Stripe',
      icon: <SiStripe size={24} />,
      color: '#635BFF'
    },
    {
      name: 'Linear',
      icon: <SiLinear size={20} />,
      color: '#000000'
    },
    {
      name: 'Vercel',
      icon: <SiVercel size={20} />,
      color: '#000000'
    },
    {
      name: 'Framer',
      icon: <SiFramer size={20} />,
      color: '#0055FF'
    },
    {
      name: 'Slack',
      icon: <SiSlack size={22} />,
      color: '#4A154B'
    }
  ];

  return (
    <section 
      translate="no" 
      className="notranslate"
      style={{ 
        padding: '3rem 0', 
        background: 'rgba(15, 23, 42, 0.02)', 
        borderTop: '1px solid rgba(15, 23, 42, 0.04)', 
        borderBottom: '1px solid rgba(15, 23, 42, 0.04)' 
      }}
    >
      <div className="container">
        <p style={{
          textAlign: 'center',
          fontSize: '0.85rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.15em',
          color: 'var(--text-muted)',
          marginBottom: '2.5rem'
        }}>
          Trusted by high-growth startups and global enterprises
        </p>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '3.5rem',
        }}>
          {brands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
              style={{
                color: 'rgba(15, 23, 42, 0.4)', // Premium grayscale slate
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.color = brand.color;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.color = 'rgba(15, 23, 42, 0.4)';
              }}
              aria-label={brand.name}
              translate="no"
              className="notranslate"
            >
              {brand.icon}
              <span style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '1.25rem',
                letterSpacing: '-0.3px',
                lineHeight: 1
              }}>
                {brand.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;

