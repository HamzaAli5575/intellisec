'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from '@iconify/react';
import Sidebar from '@/components/Sidebar';
import DashboardContent from '@/components/DashboardContent';
import AgentsPage from '@/components/AgentsPage';
import SecurityEventsPage from '@/components/SecurityEventsPage';
import IntegrityMonitoringPage from '@/components/IntegrityMonitoringPage';

/* ── Dropdown data ─────────────────────────────────────── */
const NAV_ITEMS = [
  { id: 'modules',    label: 'Modules',    icon: 'mdi:view-grid-outline' },
  { id: 'management', label: 'Management', icon: 'mdi:cog-outline' },
  { id: 'agents',     label: 'Agents',     icon: 'mdi:access-point' },
  { id: 'tools',      label: 'Tools',      icon: 'mdi:code-greater-than' },
  { id: 'security',   label: 'Security',   icon: 'mdi:shield-outline' },
  { id: 'settings',   label: 'Settings',   icon: 'mdi:tune-variant' },
];

const MODULES_PANEL = [
  {
    title: 'Security information management',
    icon: 'mdi:monitor-dashboard',
    items: ['Security Events', 'Integrity Monitoring'],
  },
  {
    title: 'Auditing and Policy Monitoring',
    icon: 'mdi:tune-variant',
    items: ['Policy Monitoring', 'System Auditing', 'Security configuration assessment'],
  },
  {
    title: 'Threat detection and response',
    icon: 'mdi:shield-alert-outline',
    items: ['Vulnerabilities', 'MITRE ATT&CK'],
  },
  {
    title: 'Regulatory Compliance',
    icon: 'mdi:file-document-multiple-outline',
    items: ['PCI DSS', 'GDPR', 'HIPAA', 'NIST 800-53', 'TSC'],
  },
];

/* ── Management Panel ───────────────────────────────────── */
const MANAGEMENT_PANEL = [
  {
    title: 'Administration',
    icon: 'mdi:shield-account-outline',
    items: ['Rules', 'Decoders', 'CDB lists', 'Groups', 'Configuration'],
  },
  {
    title: 'Status and reports',
    icon: 'mdi:chart-line',
    items: ['Status', 'Cluster', 'Statistics', 'Logs', 'Reporting'],
  },
];

/* ── Tools Panel ────────────────────────────────────────── */
const TOOLS_PANEL = [
  {
    title: 'Development Tools',
    icon: 'mdi:tools',
    items: ['API Console', 'Ruleset Test'],
  },
];

/* ── Security Panel ─────────────────────────────────────── */
const SECURITY_PANEL = [
  {
    title: 'Access Control',
    icon: 'mdi:shield-lock-outline',
    items: ['Users', 'Roles', 'Policies', 'Roles mapping'],
  },
];

/* ── Settings Panel ─────────────────────────────────────── */
const SETTINGS_PANEL = [
  {
    title: 'System Configuration',
    icon: 'mdi:cog-outline',
    items: ['API configuration', 'Modules', 'Sample data', 'Configuration', 'Logs'],
  },
  {
    title: 'Additional Options',
    icon: 'mdi:dots-horizontal',
    items: ['Miscellaneous', 'About'],
  },
];

/* ── Header Dropdown Component ─────────────────────────── */
interface HeaderDropdownProps {
  onClose: () => void;
  onPageChange?: (page: 'dashboard' | 'agents' | 'security-events' | 'integrity-monitoring') => void;
  onDropdownClose?: () => void;
}

function HeaderDropdown({ onClose, onPageChange, onDropdownClose }: HeaderDropdownProps) {
  const [activeNav, setActiveNav] = useState('modules');
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  return (
    <div className="hd-overlay" ref={ref}>
      {/* Left nav panel */}
      <div className="hd-left">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            className={`hd-nav-item ${activeNav === item.id ? 'hd-nav-active' : ''}`}
            onMouseEnter={() => setActiveNav(item.id)}
            onClick={() => setActiveNav(item.id)}
          >
            <Icon icon={item.icon} width={18} height={18} className="hd-nav-icon" />
            <span className="hd-nav-label">{item.label}</span>
            {item.id === 'modules' && (
              <Icon icon="mdi:chevron-right" width={16} height={16} className="hd-nav-arrow" />
            )}
          </button>
        ))}
      </div>

      {/* Right panel — modules */}
      {activeNav === 'modules' && (
        <div className="hd-right">
          <div className="hd-right-header">
            <Icon icon="mdi:view-grid-outline" width={15} height={15} />
            <span>Modules directory</span>
          </div>
          <div className="hd-modules-grid">
            {MODULES_PANEL.map(section => (
              <div key={section.title} className="hd-section">
                <div className="hd-section-title">
                  <Icon icon={section.icon} width={15} height={15} className="hd-section-icon" />
                  <span>{section.title}</span>
                </div>
                <ul className="hd-section-items">
                  {section.items.map(item => (
                    <li key={item}>
                      <button 
                        className={`hd-section-link ${item === 'Security Events' ? 'security-events-link' : ''} ${item === 'Integrity Monitoring' ? 'integrity-monitoring-link' : ''}`}
                        onClick={() => {
                          if (item === 'Security Events') {
                            if (onPageChange) onPageChange('security-events');
                            if (onDropdownClose) onDropdownClose();
                          } else if (item === 'Integrity Monitoring') {
                            if (onPageChange) onPageChange('integrity-monitoring');
                            if (onDropdownClose) onDropdownClose();
                          } else {
                            onClose();
                          }
                        }}
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Right panel — agents 🚀 CLICKABLE! */}
      {activeNav === 'agents' && (
        <div className="hd-right">
          <div className="hd-right-header">
            <Icon icon="mdi:access-point" width={15} height={15} />
            <span>Agents directory</span>
          </div>
          <div className="hd-modules-grid">
            {/* Main Dashboard Link - Clickable Card */}
            <div 
              className="hd-section"
              style={{ 
                cursor: 'pointer',
                border: '2px solid rgba(220, 38, 38, 0.4)',
                background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.1) 0%, transparent 100%)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 25px rgba(220, 38, 38, 0.3)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
              onClick={() => { 
                if (onPageChange) onPageChange('agents'); 
                if (onDropdownClose) onDropdownClose();
              }}
            >
              <div className="hd-section-title">
                <Icon icon="mdi:view-dashboard-outline" width={18} height={18} className="hd-section-icon" style={{color: '#dc2626'}} />
                <span style={{fontWeight: 700, fontSize: '14px'}}>🚀 Agents Dashboard</span>
              </div>
              <p style={{fontSize: '12px', color: '#aaa', margin: '8px 0 0 0'}}>
                Monitor agents • Real-time status • Deploy & manage
              </p>
            </div>

            {/* Quick Links Section */}
            <div className="hd-section">
              <div className="hd-section-title">
                <Icon icon="mdi:monitor-dashboard" width={15} height={15} className="hd-section-icon" />
                <span>Overview</span>
              </div>
              <ul className="hd-section-items">
                <li>
                  <button 
                    className="hd-section-link"
                    onClick={() => { if (onPageChange) onPageChange('agents'); if (onClose) onClose(); }}
                  >
                    All Agents (5)
                  </button>
                </li>
                <li>
                  <button 
                    className="hd-section-link"
                    onClick={() => { if (onPageChange) onPageChange('agents'); if (onClose) onClose(); }}
                  >
                    Active Agents (3)
                  </button>
                </li>
                <li><button className="hd-section-link">Disconnected (1)</button></li>
                <li><button className="hd-section-link">Pending (1)</button></li>
              </ul>
            </div>

            <div className="hd-section">
              <div className="hd-section-title">
                <Icon icon="mdi:tools" width={15} height={15} className="hd-section-icon" />
                <span>Management</span>
              </div>
              <ul className="hd-section-items">
                <li>
                  <button 
                    className="hd-section-link"
                    onClick={() => { if (onPageChange) onPageChange('agents'); if (onClose) onClose(); }}
                  >
                    Deploy new agent
                  </button>
                </li>
                <li><button className="hd-section-link">Agent groups</button></li>
                <li><button className="hd-section-link">Configuration</button></li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Right panel — management */}
      {activeNav === 'management' && (
        <div className="hd-right">
          <div className="hd-right-header">
            <Icon icon="mdi:cog-outline" width={15} height={15} />
            <span>Management directory</span>
          </div>
          <div className="hd-modules-grid">
            {MANAGEMENT_PANEL.map(section => (
              <div key={section.title} className="hd-section">
                <div className="hd-section-title">
                  <Icon icon={section.icon} width={15} height={15} className="hd-section-icon" />
                  <span>{section.title}</span>
                </div>
                <ul className="hd-section-items">
                  {section.items.map(item => (
                    <li key={item}>
                      <button className="hd-section-link" onClick={onClose}>{item}</button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Right panel — tools */}
      {activeNav === 'tools' && (
        <div className="hd-right">
          <div className="hd-right-header">
            <Icon icon="mdi:code-greater-than" width={15} height={15} />
            <span>Tools directory</span>
          </div>
          <div className="hd-modules-grid">
            {TOOLS_PANEL.map(section => (
              <div key={section.title} className="hd-section">
                <div className="hd-section-title">
                  <Icon icon={section.icon} width={15} height={15} className="hd-section-icon" />
                  <span>{section.title}</span>
                </div>
                <ul className="hd-section-items">
                  {section.items.map(item => (
                    <li key={item}><button className="hd-section-link" onClick={onClose}>{item}</button></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Right panel — security */}
      {activeNav === 'security' && (
        <div className="hd-right">
          <div className="hd-right-header">
            <Icon icon="mdi:shield-outline" width={15} height={15} />
            <span>Security directory</span>
          </div>
          <div className="hd-modules-grid">
            {SECURITY_PANEL.map(section => (
              <div key={section.title} className="hd-section">
                <div className="hd-section-title">
                  <Icon icon={section.icon} width={15} height={15} className="hd-section-icon" />
                  <span>{section.title}</span>
                </div>
                <ul className="hd-section-items">
                  {section.items.map(item => (
                    <li key={item}><button className="hd-section-link" onClick={onClose}>{item}</button></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Right panel — settings */}
      {activeNav === 'settings' && (
        <div className="hd-right">
          <div className="hd-right-header">
            <Icon icon="mdi:tune-variant" width={15} height={15} />
            <span>Settings directory</span>
          </div>
          <div className="hd-modules-grid">
            {SETTINGS_PANEL.map(section => (
              <div key={section.title} className="hd-section">
                <div className="hd-section-title">
                  <Icon icon={section.icon} width={15} height={15} className="hd-section-icon" />
                  <span>{section.title}</span>
                </div>
                <ul className="hd-section-items">
                  {section.items.map(item => (
                    <li key={item}><button className="hd-section-link" onClick={onClose}>{item}</button></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Main Dashboard Page ───────────────────────────────── */
export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ username: string; role: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'agents' | 'security-events' | 'integrity-monitoring'>('dashboard');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isAuthenticated = localStorage.getItem('isAuthenticated');
      const userData = localStorage.getItem('user');
      if (!isAuthenticated || !userData) { router.push('/'); return; }
      try { setUser(JSON.parse(userData)); }
      catch { router.push('/'); }
    }
    setIsLoading(false);
  }, [router]);

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('user');
    }
    router.push('/');
  };

  if (isLoading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-ring"></div>
        <p className="loading-msg">Initializing Intellisec...</p>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <Sidebar isOpen={isSidebarOpen} onToggle={() => setIsSidebarOpen(p => !p)} />

      <div className={`main-area ${isSidebarOpen ? 'main-shifted' : ''}`}>

        {/* TOP HEADER */}
        <header className="top-header">
          <div className="header-left" style={{ position: 'relative' }}>
            <h1 className="header-title">

              {/* ✅ HOME ICON - Smart Navigation (Works for ALL sub-pages!) */}
              <button
                className="header-home-btn"
                onClick={() => {
                  if (currentPage !== 'dashboard') {
                    setCurrentPage('dashboard'); // From ANY sub-page → Dashboard
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' }); // On Dashboard → Stay
                  }
                }}
                aria-label={currentPage !== 'dashboard' ? 'Back to Dashboard' : 'Home'}
                title={currentPage !== 'dashboard' ? 'Back to Dashboard' : 'Home'}
              >
                <Icon icon="mdi:home-outline" width={20} height={20} />
              </button>

              {/* Brand */}
              Intelli<span className="title-red">sec</span>

              {/* ARROW — rotates when open, toggles dropdown */}
              <button
                className="header-arrow-btn"
                onClick={() => setIsDropdownOpen(p => !p)}
                aria-label="Toggle modules menu"
              >
                <svg
                  width="16" height="16" viewBox="0 0 24 24"
                  fill="none" stroke="#ffffff"
                  strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  style={{
                    transition: 'transform 0.25s ease',
                    transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              <span className="header-modules">Modules</span>
            </h1>

            {/* DROPDOWN — renders below header-left */}
            {isDropdownOpen && (
              <HeaderDropdown 
                onClose={() => setIsDropdownOpen(false)} 
                onPageChange={setCurrentPage}
                onDropdownClose={() => setIsDropdownOpen(false)}
              />
            )}
          </div>

          <div className="header-right">
            <div className="user-profile">
              <div className="avatar-icon">
                <Icon icon="mdi:account-circle" width={32} height={32} />
              </div>
              <div className="profile-info">
                <span className="username">{user?.username}</span>
                <span className="role-badge">{user?.role}</span>
              </div>
            </div>
            <button className="btn-logout" onClick={handleLogout} type="button">
              <Icon icon="mdi:logout" width={18} height={18} />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* ✅ CONTENT AREA - Page Switching Logic (ALL 4 Pages!) */}
        <div className="content-scrollable">
          {currentPage === 'dashboard' ? (
            <DashboardContent 
              onNavigateToSecurityEvents={() => setCurrentPage('security-events')}
              onNavigateToIntegrityMonitoring={() => setCurrentPage('integrity-monitoring')}
              onNavigateToAgents={() => setCurrentPage('agents')}
            />
          ) : currentPage === 'agents' ? (
            <AgentsPage onBack={() => setCurrentPage('dashboard')} />
          ) : currentPage === 'security-events' ? (
            <SecurityEventsPage onBack={() => setCurrentPage('dashboard')} />
          ) : (
            <IntegrityMonitoringPage onBack={() => setCurrentPage('dashboard')} />
          )}
        </div>
      </div>

      <div className="corner corner-tl"></div>
      <div className="corner corner-tr"></div>
      <div className="corner corner-bl"></div>
      <div className="corner corner-br"></div>

      <footer className="app-footer">
        <span>© 2025 Intellisec · All systems operational · v4.8.2</span>
      </footer>
    </div>
  );
}