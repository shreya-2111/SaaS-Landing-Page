import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';

const FAQAccordion = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: 'What is Zenith and how does it automate operations?',
      answer: 'Zenith is an AI-powered SaaS automation platform that synchronizes data, coordinates pipelines, and monitors workflows. It connects your databases, cloud networks, and developer APIs to execute autonomous workflows based on pre-defined triggers and artificial intelligence agents.'
    },
    {
      question: 'Is there a free trial option available?',
      answer: 'Yes! We offer a 14-day free trial on both our Starter and Pro plans. No credit card is required to sign up, allowing you to test out our automated flows and analytics dashboards risk-free.'
    },
    {
      question: 'How secure is the platform\'s cloud sync mechanism?',
      answer: 'Zenith employs industry-standard encryption protocols (AES-256 for data at rest and TLS 1.3 for data in transit). We support SAML SSO, strict Role-Based Access Control (RBAC), and conduct weekly automated vulnerability assessments to keep your credentials and data safe.'
    },
    {
      question: 'Can I customize my workflows with custom scripts or code?',
      answer: 'Absolutely. While Zenith features a visual drag-and-drop designer for flow orchestration, advanced developers can write custom JavaScript/Python hooks, configure advanced WebAPI triggers, and connect Webhooks directly to control logic.'
    },
    {
      question: 'How is billing calculated for scaling teams?',
      answer: 'Billing is calculated on a per-seat basis monthly or yearly. If you add team members mid-cycle, we prorate the costs. You can toggle between monthly and yearly billing anytime from your billing panel to take advantage of our 20% discount.'
    }
  ];

  const toggleAccordion = (idx) => {
    if (activeIndex === idx) {
      setActiveIndex(null);
    } else {
      setActiveIndex(idx);
    }
  };

  return (
    <section id="faq" style={{ position: 'relative' }}>
      <div className="glow-bg" style={{ '--glow-color': 'rgba(124, 58, 237, 0.05)', bottom: '5%', left: '50%', transform: 'translateX(-50%)' }} />

      <div className="container" style={{ maxWidth: '800px' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', margin: '0 auto 4rem auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
            Got Questions?
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', letterSpacing: '-1px' }}>
            Frequently Asked Questions
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
            Can't find what you are looking for? Reach out to our developer support team.
          </p>
        </div>

        {/* Accordions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={idx}
                style={{
                  background: 'var(--card-bg)',
                  border: `1px solid ${isOpen ? 'var(--primary)' : 'var(--card-border)'}`,
                  borderRadius: '16px',
                  overflow: 'hidden',
                  transition: 'border-color 0.3s ease'
                }}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  style={{
                    width: '100%',
                    padding: '1.5rem',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-main)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    outline: 'none',
                    textAlign: 'left',
                    fontWeight: 600,
                    fontSize: '1.05rem',
                    gap: '1rem'
                  }}
                >
                  <span>{faq.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      color: isOpen ? 'var(--primary)' : 'var(--text-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <FiChevronDown size={20} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div style={{
                        padding: '0 1.5rem 1.5rem 1.5rem',
                        color: 'var(--text-secondary)',
                        fontSize: '0.95rem',
                        lineHeight: 1.6,
                        borderTop: '1px solid var(--card-border)',
                        paddingTop: '1rem'
                      }}>
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQAccordion;
