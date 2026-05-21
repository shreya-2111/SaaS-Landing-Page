import { motion } from 'framer-motion';
import { FiCpu, FiBarChart2, FiUsers, FiCloud, FiTrendingUp, FiShield } from 'react-icons/fi';
import FeatureCard from './FeatureCard';

const FeaturesSection = () => {
  const features = [
    {
      icon: FiCpu,
      title: 'AI Automation',
      description: 'Streamline repetitive tasks and complex logic flows using custom intelligent autonomous agents.',
      color: '#7C3AED' // Purple
    },
    {
      icon: FiBarChart2,
      title: 'Analytics Dashboard',
      description: 'Interact with fully customized high-fidelity reports detailing traffic, operations, and anomalies.',
      color: '#06B6D4' // Cyan
    },
    {
      icon: FiUsers,
      title: 'Team Collaboration',
      description: 'Coordinate workspace modifications and pipeline configurations in real-time with your department.',
      color: '#EC4899' // Pink
    },
    {
      icon: FiCloud,
      title: 'Cloud Sync',
      description: 'Sync files, database state, and configurations securely across serverless environments instantly.',
      color: '#3B82F6' // Blue
    },
    {
      icon: FiTrendingUp,
      title: 'Real-time Insights',
      description: 'Identify bottleneck operations and scale resources dynamically using continuous streaming statistics.',
      color: '#10B981' // Green
    },
    {
      icon: FiShield,
      title: 'Enterprise Security',
      description: 'Protect workspace operations with SAML SSO, granular RBAC permissions, and end-to-end data encryption.',
      color: '#F59E0B' // Amber
    }
  ];

  const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  const gridVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardContainerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="features" style={{ position: 'relative' }}>
      {/* Background glow behind features grid */}
      <div className="glow-bg" style={{ '--glow-color': 'rgba(79, 70, 229, 0.05)', top: '40%', left: '50%', transform: 'translate(-50%, -50%)' }} />

      <div className="container">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={headerVariants}
          style={{
            textAlign: 'center',
            maxWidth: '650px',
            margin: '0 auto 5rem auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}
        >
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
            Core Capabilities
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', letterSpacing: '-1px' }}>
            Built for Hyper-Growth Teams
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
            Supercharge your workflow. Zenith replaces fragmented tooling with a unified workspace, intelligent systems, and analytics.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="features-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={gridVariants}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '2rem',
          }}
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={cardContainerVariants}>
              <FeatureCard {...feature} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .features-grid {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default FeaturesSection;
