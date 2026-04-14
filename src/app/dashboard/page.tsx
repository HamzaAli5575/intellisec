'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from '@iconify/react';
import Sidebar from '@/components/Sidebar';
import DashboardContent from '@/components/DashboardContent';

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
    icon: 'mdi:file-document-outline',
    items: ['Vulnerabilities', 'MITRE ATT&CK'],
  },
  {
    title: 'Regulatory Compliance',
    icon: 'mdi:file-document-multiple-outline',
    items: ['PCI DSS', 'GDPR', 'HIPAA', 'NIST 800-53', 'TSC'],
  },
];

/* ── Header Dropdown Component ─────────────────────────── */
function HeaderDropdown({ onClose }: { onClose: () => void }) {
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
                      <button className="hd-section-link" onClick={onClose}>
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

      {/* Placeholder panel for other nav items */}
      {activeNav !== 'modules' && (
        <div className="hd-right hd-right-empty">
          <Icon icon="mdi:tools" width={32} height={32} style={{ opacity: 0.2, color: '#dc2626' }} />
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '13px', marginTop: '12px' }}>
            {NAV_ITEMS.find(n => n.id === activeNav)?.label} — coming soon
          </p>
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

              {/* ① HOME ICON — goes to '/' from any page */}
              <button
                className="header-home-btn"
                onClick={() => router.push('/')}
                aria-label="Go to home"
                title="Home"
              >
                <Icon icon="mdi:home-outline" width={20} height={20} />
              </button>

              {/* Brand */}
              Intelli<span className="title-red">sec</span>

              {/* ② ARROW — rotates when open, toggles dropdown */}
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
              <HeaderDropdown onClose={() => setIsDropdownOpen(false)} />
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

        <div className="content-scrollable">
          <DashboardContent />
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
