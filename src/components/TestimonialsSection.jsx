const TestimonialsSection = () => {
  const row1 = [
    {
      name: 'Sarah Jenkins',
      role: 'CTO, CloudSync',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
      text: 'Zenith has cut our operations integration times by 40%. The autonomous agent triggers are robust and incredibly easy to manage.'
    },
    {
      name: 'Marcus Chen',
      role: 'VP of Engineering, HyperFlow',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      text: 'The dashboard preview sold us, but the live streaming analytics kept us hooked. It handles all our webhook payloads without breakages.'
    },
    {
      name: 'Alena Vostrikov',
      role: 'Lead Architect, DesignLabs',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
      text: 'A stunning developer experience coupled with enterprise-grade security. Setting up SAML SSO and RBAC profiles took just minutes.'
    }
  ];

  const row2 = [
    {
      name: 'David Kim',
      role: 'DevOps Manager, NodeVentures',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      text: 'Cloud sync runs flawlessly in serverless environments. Deploying updates automatically in the background has simplified our release flows.'
    },
    {
      name: 'Jessica Miller',
      role: 'Director of Ops, ScaleUp',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face',
      text: 'Zenith is the unified workspace we were searching for. We replaced three different services with this single dashboard. Highly recommended!'
    },
    {
      name: 'Liam O\'Connor',
      role: 'Founder, SwiftLaunch',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face',
      text: 'Our transaction volume grew 3x last month, and Zenith scaled with us without dropping a single webhook or API trigger. Exceptional tool.'
    }
  ];

  const renderCard = (user, index) => (
    <div
      key={index}
      className="glass"
      style={{
        flex: '0 0 350px',
        maxWidth: '350px',
        padding: '2rem',
        borderRadius: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        border: '1px solid var(--card-border)',
        cursor: 'pointer',
        textAlign: 'left'
      }}
    >
      {/* Stars */}
      <div style={{ display: 'flex', gap: '2px', color: '#F59E0B' }}>
        {[...Array(5)].map((_, i) => (
          <span key={i} style={{ fontSize: '1rem' }}>★</span>
        ))}
      </div>

      <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.5, flexGrow: 1 }}>
        "{user.text}"
      </p>

      {/* User profile */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <img
          src={user.image}
          alt={user.name}
          style={{
            width: '2.75rem',
            height: '2.75rem',
            borderRadius: '50%',
            objectFit: 'cover',
            border: '2px solid var(--card-border)'
          }}
        />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)' }}>{user.name}</h4>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user.role}</span>
        </div>
      </div>
    </div>
  );

  return (
    <section style={{ overflow: 'hidden', padding: '6rem 0' }}>
      <div className="glow-bg" style={{ '--glow-color': 'rgba(6, 182, 212, 0.08)', top: '10%', left: '5%' }} />

      <div className="container" style={{ marginBottom: '4rem' }}>
        <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
            Wall of Love
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', letterSpacing: '-1px' }}>
            Trusted by the World's Best Teams
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
            See what developers, founders, and product operators are building with Zenith.
          </p>
        </div>
      </div>

      {/* Marquee Lanes */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100vw', position: 'relative', left: '50%', right: '50%', marginLeft: '-50vw', marginRight: '-50vw' }}>
        {/* Row 1: Left */}
        <div style={{ display: 'flex', overflow: 'hidden', maskImage: 'linear-gradient(to right, transparent, white 20%, white 80%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, white 20%, white 80%, transparent)' }}>
          <div className="marquee-track left-track" style={{ display: 'flex', gap: '1.5rem', width: 'max-content' }}>
            {/* Double cards to support infinite scroll loop */}
            {row1.map((user, idx) => renderCard(user, idx))}
            {row1.map((user, idx) => renderCard(user, `dup-${idx}`))}
            {row1.map((user, idx) => renderCard(user, `dup2-${idx}`))}
          </div>
        </div>

        {/* Row 2: Right */}
        <div style={{ display: 'flex', overflow: 'hidden', maskImage: 'linear-gradient(to right, transparent, white 20%, white 80%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, white 20%, white 80%, transparent)' }}>
          <div className="marquee-track right-track" style={{ display: 'flex', gap: '1.5rem', width: 'max-content' }}>
            {row2.map((user, idx) => renderCard(user, idx))}
            {row2.map((user, idx) => renderCard(user, `dup-${idx}`))}
            {row2.map((user, idx) => renderCard(user, `dup2-${idx}`))}
          </div>
        </div>
      </div>

      <style>{`
        .marquee-track {
          display: flex;
          will-change: transform;
        }
        .left-track {
          animation: marquee-left 35s linear infinite;
        }
        .right-track {
          animation: marquee-right 35s linear infinite;
        }
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-33.33%); }
          100% { transform: translateX(0); }
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection;
