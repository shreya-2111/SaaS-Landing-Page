import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiArrowRight } from 'react-icons/fi';

const PricingSection = () => {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: 'Starter',
      priceMonthly: 19,
      priceYearly: 15,
      description: 'Ideal for individuals and small teams starting their automation journey.',
      features: [
        'Up to 5 automated flows',
        'Basic real-time insights',
        'Standard execution queues',
        'Email customer support',
        '1 active team seat'
      ],
      isPopular: false,
      color: '#94A3B8',
      btnText: 'Start Free Trial',
      btnClass: 'btn-secondary'
    },
    {
      name: 'Pro',
      priceMonthly: 49,
      priceYearly: 39,
      description: 'Perfect for scaling startup teams requiring complete integration stacks.',
      features: [
        'Unlimited automated flows',
        'Advanced analytics dashboard',
        'Accelerated queue executions',
        '24/7 Priority chat support',
        '5 active team seats Included',
        'Custom webhooks & WebAPI'
      ],
      isPopular: true,
      color: 'var(--primary)',
      btnText: 'Get Started Now',
      btnClass: 'btn-primary'
    },
    {
      name: 'Enterprise',
      priceMonthly: 99,
      priceYearly: 79,
      description: 'Custom setups for organizations with heavy transactional throughput.',
      features: [
        'Custom SLA guarantees',
        'Granular RBAC configurations',
        'SAML SSO & Audit logging',
        'Dedicated success manager',
        'Unlimited team seats',
        'Custom integrations development'
      ],
      isPopular: false,
      color: 'var(--accent)',
      btnText: 'Contact Sales',
      btnClass: 'btn-secondary'
    }
  ];

  return (
    <section id="pricing" style={{ position: 'relative' }}>
      <div className="glow-bg" style={{ '--glow-color': 'rgba(79, 70, 229, 0.06)', top: '-5%', right: '5%' }} />

      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 4rem auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
            Flexible Pricing
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', letterSpacing: '-1px' }}>
            Choose the Perfect Plan for Your Scale
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
            Transparent pricing designed to fit startups of all sizes. Save up to 20% on our annual plans.
          </p>

          {/* Toggle Button */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem' }}>
            <span style={{ fontSize: '0.9rem', color: !isYearly ? 'var(--text-main)' : 'var(--text-secondary)', fontWeight: 600 }}>Monthly</span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              style={{
                width: '3.5rem',
                height: '2rem',
                borderRadius: '9999px',
                background: 'rgba(15, 23, 42, 0.05)',
                border: '1px solid var(--card-border)',
                position: 'relative',
                cursor: 'pointer',
                padding: '2px',
                outline: 'none',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <motion.div
                layout
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                style={{
                  width: '1.6rem',
                  height: '1.6rem',
                  borderRadius: '50%',
                  background: 'var(--primary)',
                  position: 'absolute',
                  left: isYearly ? 'calc(100% - 1.75rem)' : '3px',
                }}
              />
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.9rem', color: isYearly ? 'var(--text-main)' : 'var(--text-secondary)', fontWeight: 600 }}>Annually</span>
              <span style={{
                background: 'rgba(6, 182, 212, 0.15)',
                color: 'var(--accent)',
                padding: '0.2rem 0.5rem',
                borderRadius: '9999px',
                fontSize: '0.75rem',
                fontWeight: 700
              }}>Save 20%</span>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="pricing-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '2rem', alignItems: 'stretch', maxWidth: '1100px', margin: '0 auto' }}>
          {plans.map((plan, index) => {
            const currentPrice = isYearly ? plan.priceYearly : plan.priceMonthly;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ y: plan.isPopular ? -12 : -6 }}
                style={{
                  background: 'var(--card-bg)',
                  border: plan.isPopular ? '2px solid var(--primary)' : '1px solid var(--card-border)',
                  borderRadius: '24px',
                  padding: '3rem 2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  textAlign: 'left',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: plan.isPopular ? '0 20px 40px rgba(79, 70, 229, 0.12)' : '0 10px 30px rgba(15, 23, 42, 0.02)',
                  zIndex: plan.isPopular ? 5 : 1
                }}
              >
                {/* Glow behind popular card */}
                {plan.isPopular && (
                  <div style={{
                    position: 'absolute',
                    top: '-50px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '150px',
                    height: '150px',
                    background: 'radial-gradient(circle, rgba(79, 70, 229, 0.12) 0%, transparent 70%)',
                    pointerEvents: 'none',
                    zIndex: -1
                  }} />
                )}

                {/* Popular tag */}
                {plan.isPopular && (
                  <div style={{
                    position: 'absolute',
                    top: '1.25rem',
                    right: '1.25rem',
                    background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                    color: '#FFF',
                    padding: '0.3rem 0.9rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    boxShadow: '0 4px 10px rgba(79, 70, 229, 0.2)'
                  }}>
                    Recommended
                  </div>
                )}

                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>{plan.name}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '2rem', minHeight: '48px' }}>
                  {plan.description}
                </p>

                {/* Price */}
                <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: '2rem' }}>
                  <span style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>$</span>
                  <motion.span
                    key={currentPrice}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ fontSize: '3.75rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1 }}
                  >
                    {currentPrice}
                  </motion.span>
                  <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginLeft: '0.5rem' }}>/user/mo</span>
                </div>

                {/* Divider */}
                <div style={{ height: '1px', background: 'var(--card-border)', width: '100%', marginBottom: '2rem' }} />

                {/* Features List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem', flexGrow: 1 }}>
                  {plan.features.map((feature, fIdx) => (
                    <div key={fIdx} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                      <div style={{
                        width: '1.25rem',
                        height: '1.25rem',
                        borderRadius: '50%',
                        background: plan.isPopular ? 'rgba(79, 70, 229, 0.1)' : 'rgba(15, 23, 42, 0.04)',
                        color: plan.isPopular ? 'var(--primary)' : 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <FiCheck size={12} strokeWidth={3} />
                      </div>
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Action CTA */}
                <button className={`btn ${plan.btnClass}`} style={{ width: '100%', display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                  {plan.btnText} <FiArrowRight />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          .pricing-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }
        @media (max-width: 480px) {
          .pricing-grid > div {
            padding: 2.5rem 1.25rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default PricingSection;
