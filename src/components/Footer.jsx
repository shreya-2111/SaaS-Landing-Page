import { useState } from 'react';
import { FiTwitter, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubmitted(true);
      setEmail('');
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  const productLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Dashboard', href: '#dashboard' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Integrations', href: '#' }
  ];

  const companyLinks = [
    { name: 'About', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Contact', href: '#' }
  ];

  const legalLinks = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' }
  ];

  return (
    <footer style={{
      background: 'var(--bg-darker)',
      borderTop: '1px solid var(--card-border)',
      padding: '5rem 0 2rem 0',
      position: 'relative',
      zIndex: 10,
      textAlign: 'left'
    }}>
      <div className="container">
        {/* Footer Top Links Grid */}
        <div className="footer-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr 0.8fr 1.2fr',
          gap: '3rem',
          marginBottom: '4rem'
        }}>
          {/* Logo & Tagline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
              <div style={{
                width: '2rem',
                height: '2rem',
                borderRadius: '6px',
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 10px rgba(79, 70, 229, 0.2)'
              }}>
                <span style={{ fontWeight: 800, fontSize: '1.1rem', color: '#FFF' }}>Z</span>
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.35rem', color: 'var(--text-main)', letterSpacing: '-0.3px' }}>Zenith</span>
            </a>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Build, run, and scale operations automatically using next-generation cloud intelligence.
            </p>
            {/* Socials */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              <a href="#" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }} className="social-link" aria-label="Twitter">
                <FiTwitter size={18} />
              </a>
              <a href="#" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }} className="social-link" aria-label="GitHub">
                <FiGithub size={18} />
              </a>
              <a href="#" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }} className="social-link" aria-label="LinkedIn">
                <FiLinkedin size={18} />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-main)', fontWeight: 600 }}>Product</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {productLinks.map((link, idx) => (
                <a key={idx} href={link.href} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} className="footer-link">
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-main)', fontWeight: 600 }}>Company</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {companyLinks.map((link, idx) => (
                <a key={idx} href={link.href} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} className="footer-link">
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-main)', fontWeight: 600 }}>Stay Updated</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Subscribe to our monthly developer newsletter for guides, product drops, and case studies.
            </p>
            <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem', width: '100%', position: 'relative' }}>
              <input
                type="email"
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  background: 'rgba(15, 23, 42, 0.04)',
                  border: '1px solid var(--card-border)',
                  borderRadius: '9999px',
                  padding: '0.6rem 1.25rem',
                  fontSize: '0.9rem',
                  color: 'var(--text-main)',
                  outline: 'none',
                  flexGrow: 1,
                  paddingRight: '3.25rem',
                  transition: 'border-color 0.2s'
                }}
                className="newsletter-input"
              />
              <button
                type="submit"
                style={{
                  position: 'absolute',
                  right: '4px',
                  top: '4px',
                  bottom: '4px',
                  width: '2rem',
                  height: '2rem',
                  borderRadius: '50%',
                  background: 'var(--primary)',
                  border: 'none',
                  color: '#FFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                className="newsletter-btn"
                aria-label="Subscribe"
              >
                <FiSend size={12} />
              </button>
            </form>
            {isSubmitted && (
              <span style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 600 }}>
                Thanks for subscribing! Check your inbox soon.
              </span>
            )}
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'var(--card-border)', width: '100%', marginBottom: '2rem' }} />

        {/* Bottom Panel */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.85rem',
          color: 'var(--text-muted)'
        }}>
          <span>&copy; 2024 Zenith Inc. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {legalLinks.map((link, idx) => (
              <a key={idx} href={link.href} style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }} className="footer-link">
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .footer-link:hover, .social-link:hover {
          color: var(--primary) !important;
        }
        .newsletter-input:focus {
          border-color: var(--primary) !important;
        }
        .newsletter-btn:hover {
          background: var(--primary-hover) !important;
          transform: scale(1.05);
        }
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 2.5rem !important;
          }
        }
        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
