import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiBell, FiSearch, FiDollarSign, FiUsers, FiTrendingUp, 
  FiArrowUpRight, FiRefreshCw, FiGrid, FiBarChart2, FiSettings, FiSliders
} from 'react-icons/fi';

const DashboardPreview = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const tabs = ['Overview', 'Analytics', 'System Logs'];

  const stats = [
    { title: 'Gross Revenue', value: '$84,230', change: '+12.4%', isPositive: true, icon: FiDollarSign, color: '#4F46E5' },
    { title: 'Active Sessions', value: '14,842', change: '+8.2%', isPositive: true, icon: FiUsers, color: '#0EA5E9' },
    { title: 'Success Rate', value: '99.98%', change: '+0.02%', isPositive: true, icon: FiTrendingUp, color: '#10B981' }
  ];

  const logs = [
    { event: 'AI agent deployed pipeline', time: '2 mins ago', status: 'success' },
    { event: 'Database backup synchronized', time: '14 mins ago', status: 'success' },
    { event: 'SAML SSO Configuration updated', time: '1 hour ago', status: 'warning' }
  ];

  return (
    <section id="dashboard" style={{ position: 'relative' }}>
      <div className="glow-bg" style={{ '--glow-color': 'rgba(14, 165, 233, 0.05)', bottom: '-10%', left: '10%' }} />

      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 4rem auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
            Interactive Dashboard
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', letterSpacing: '-1px' }}>
            Everything You Need to Scale
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
            Monitor and manage your operations in a beautiful, unified workspace designed for performance and speed.
          </p>
        </div>

        {/* Dashboard Window Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1] }}
          className="glass"
          style={{
            maxWidth: '1100px',
            margin: '0 auto',
            overflow: 'hidden',
            boxShadow: '0 30px 60px -15px rgba(15,23,42,0.08), 0 1px 3px rgba(0,0,0,0.02)',
            border: '1px solid rgba(15, 23, 42, 0.06)'
          }}
        >
          {/* macOS Topbar */}
          <div style={{
            background: 'rgba(241, 245, 249, 0.9)',
            padding: '1rem 1.5rem',
            borderBottom: '1px solid rgba(15, 23, 42, 0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#EF4444' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#F59E0B' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10B981' }} />
            </div>
            <div style={{ display: 'flex', background: 'rgba(15, 23, 42, 0.04)', borderRadius: '6px', padding: '0.2rem 0.6rem', fontSize: '0.75rem', color: 'var(--text-secondary)', gap: '0.5rem', alignItems: 'center' }}>
              <span>zenith-dashboard.v2.dev</span>
            </div>
            <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)' }}>
              <FiBell style={{ cursor: 'pointer' }} />
              <FiSettings style={{ cursor: 'pointer' }} />
            </div>
          </div>

          {/* Main Dashboard Layout */}
          <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '220px 1fr', minHeight: '520px' }}>
            {/* Sidebar */}
            <div style={{
              background: 'rgba(241, 245, 249, 0.3)',
              borderRight: '1px solid rgba(15, 23, 42, 0.05)',
              padding: '1.5rem 1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              textAlign: 'left'
            }} className="db-sidebar">
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Menu</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0.75rem', background: 'rgba(79, 70, 229, 0.08)', color: 'var(--primary)', borderRadius: '8px', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 600 }}>
                  <FiGrid size={16} style={{ color: 'var(--primary)' }} /> Overview
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0.75rem', color: 'var(--text-secondary)', borderRadius: '8px', fontSize: '0.9rem', cursor: 'pointer' }} className="sidebar-item">
                  <FiBarChart2 size={16} /> Analytics
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0.75rem', color: 'var(--text-secondary)', borderRadius: '8px', fontSize: '0.9rem', cursor: 'pointer' }} className="sidebar-item">
                  <FiSliders size={16} /> Automation
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="db-content-area" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', textAlign: 'left' }}>
              {/* Tab Navigation & Search */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', background: 'rgba(15, 23, 42, 0.02)', border: '1px solid rgba(15, 23, 42, 0.05)', borderRadius: '8px', padding: '0.25rem' }}>
                  {tabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      style={{
                        padding: '0.4rem 1rem',
                        border: 'none',
                        background: activeTab === tab ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
                        color: activeTab === tab ? 'var(--text-main)' : 'var(--text-secondary)',
                        borderRadius: '6px',
                        fontSize: '0.85rem',
                        fontWeight: activeTab === tab ? 600 : 500,
                        cursor: 'pointer',
                        boxShadow: activeTab === tab ? '0 1px 3px rgba(0,0,0,0.05)' : 'none',
                        transition: 'all 0.2s'
                      }}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <FiSearch style={{ position: 'absolute', left: '0.75rem', color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    placeholder="Search logs..."
                    style={{
                      background: 'rgba(255, 255, 255, 0.9)',
                      border: '1px solid rgba(15, 23, 42, 0.06)',
                      padding: '0.4rem 1rem 0.4rem 2.25rem',
                      borderRadius: '8px',
                      color: 'var(--text-main)',
                      fontSize: '0.85rem',
                      outline: 'none',
                      width: '200px',
                      boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)'
                    }}
                  />
                </div>
              </div>

              {/* Stats Row */}
              <div className="stats-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
                {stats.map((stat, idx) => {
                  const StatIcon = stat.icon;
                  return (
                    <div
                      key={idx}
                      style={{
                        background: '#FFFFFF',
                        border: '1px solid rgba(15, 23, 42, 0.05)',
                        borderRadius: '12px',
                        padding: '1.25rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        position: 'relative',
                        boxShadow: '0 4px 12px rgba(15, 23, 42, 0.02)'
                      }}
                    >
                      <div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>{stat.title}</span>
                        <h3 style={{ fontSize: '1.6rem', marginTop: '0.25rem', fontWeight: 700, color: 'var(--text-main)' }}>{stat.value}</h3>
                        <span style={{ fontSize: '0.75rem', color: '#10B981', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.25rem' }}>
                          {stat.change} <FiArrowUpRight />
                        </span>
                      </div>
                      <div style={{
                        width: '2.5rem',
                        height: '2.5rem',
                        borderRadius: '8px',
                        background: `${stat.color}0d`,
                        color: stat.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <StatIcon size={18} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Chart & Activity Feed Grid */}
              <div className="chart-activity-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '1.5rem' }}>
                {/* SVG Area Chart */}
                <div style={{
                  background: '#FFFFFF',
                  border: '1px solid rgba(15, 23, 42, 0.05)',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  position: 'relative',
                  boxShadow: '0 4px 12px rgba(15, 23, 42, 0.02)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Operational Efficiency</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Updated live</span>
                  </div>
                  {/* Vector Chart Graph */}
                  <div style={{ width: '100%', height: '160px', position: 'relative' }}>
                    <svg viewBox="0 0 500 160" width="100%" height="100%" style={{ overflow: 'visible' }}>
                      <defs>
                        <linearGradient id="gradient-area" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.15" />
                          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      {/* Grid lines */}
                      <line x1="0" y1="40" x2="500" y2="40" stroke="rgba(15,23,42,0.02)" strokeWidth="1" />
                      <line x1="0" y1="80" x2="500" y2="80" stroke="rgba(15,23,42,0.02)" strokeWidth="1" />
                      <line x1="0" y1="120" x2="500" y2="120" stroke="rgba(15,23,42,0.02)" strokeWidth="1" />
                      
                      {/* Graph Line Area */}
                      <path
                        d="M0,140 Q40,110 80,105 T160,80 T240,100 T320,60 T400,85 T500,40 L500,160 L0,160 Z"
                        fill="url(#gradient-area)"
                      />
                      {/* Graph Line */}
                      <path
                        d="M0,140 Q40,110 80,105 T160,80 T240,100 T320,60 T400,85 T500,40"
                        fill="none"
                        stroke="var(--primary)"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      
                      {/* Hotspots */}
                      <circle cx="320" cy="60" r="5" fill="var(--accent)" stroke="var(--bg-lighter)" strokeWidth="1.5" />
                      <circle cx="500" cy="40" r="5" fill="var(--primary)" stroke="var(--bg-lighter)" strokeWidth="1.5" />
                    </svg>
                  </div>
                </div>

                {/* Activity Feed */}
                <div style={{
                  background: '#FFFFFF',
                  border: '1px solid rgba(15, 23, 42, 0.05)',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  boxShadow: '0 4px 12px rgba(15, 23, 42, 0.02)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Active Nodes</span>
                    <FiRefreshCw size={14} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} className="spin" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {logs.map((log, idx) => (
                      <div key={idx} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                        <div style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          background: log.status === 'success' ? '#10B981' : '#F59E0B',
                          boxShadow: `0 0 10px ${log.status === 'success' ? 'rgba(16,185,129,0.3)' : 'rgba(245,158,11,0.3)'}`,
                          marginTop: '6px'
                        }} />
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-main)', fontWeight: 500 }}>{log.event}</span>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{log.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .sidebar-item:hover {
          background: rgba(15,23,42,0.03);
          color: var(--text-main) !important;
        }
        .spin {
          animation: spinning-icon 2s linear infinite;
        }
        @keyframes spinning-icon {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 900px) {
          .dashboard-grid {
            grid-template-columns: 1fr !important;
          }
          .db-sidebar {
            display: none !important;
          }
          .chart-activity-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .db-content-area {
            padding: 1.25rem 1rem !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default DashboardPreview;
