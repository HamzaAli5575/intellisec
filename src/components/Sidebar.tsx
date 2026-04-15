'use client';

import { useState } from 'react';
import Icon from './Icon';

interface MenuItem {
  icon: string;
  label: string;
  hasSubmenu?: boolean;
  submenu?: string[];
}

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const [expandedMenus, setExpandedMenus] = useState<Set<string>>(new Set());

  const menuItems: MenuItem[] = [
    {
      icon: 'mdi:clock-outline',
      label: 'Recently viewed',
      hasSubmenu: true,
      submenu: ['No recently viewed items']
    },
    {
      icon: 'mdi:alpha-i-circle-outline',
      label: 'Intellisec',
      hasSubmenu: true,
      submenu: []
    },
    {
      icon: 'mdi:view-dashboard-outline',
      label: 'Search Dashboards',
      hasSubmenu: true,
      submenu: ['Discover', 'Dashboard', 'Visualize']
    },
    {
      icon: 'mdi:puzzle-outline',
      label: 'Plugins',
      hasSubmenu: true,
      submenu: ['Reporting', 'Alerting', 'Maps', 'Notifications', 'Index Management', 'Snapshot Management', 'Security']
    },
    {
      icon: 'mdi:cog-outline',
      label: 'Management',
      hasSubmenu: true,
      submenu: ['Dev Tools', 'Stack Management']
    }
  ];

  const toggleMenu = (label: string) => {
    const newExpanded = new Set(expandedMenus);
    if (newExpanded.has(label)) {
      newExpanded.delete(label);
    } else {
      newExpanded.add(label);
    }
    setExpandedMenus(newExpanded);
  };

  return (
    <>
      {/* Hamburger Menu Button */}
      <button
        className="hamburger-btn"
        onClick={onToggle}
        aria-label="Toggle navigation menu"
        title="Open menu"
      >
        <div className={`hamburger-icon ${isOpen ? 'open' : ''}`}>
          <span className="ham-line ham-line-1"></span>
          <span className="ham-line ham-line-2"></span>
          <span className="ham-line ham-line-3"></span>
        </div>
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onToggle}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Panel */}
      <aside className={`sidebar-panel ${isOpen ? 'sidebar-visible' : ''}`}>

        {/* Sidebar Header — only home icon + mobile close button, no logo text or Modules */}
        <header className="sidebar-header">
          <div className="sidebar-logo">
            <Icon icon="mdi:home-outline" width={20} height={20} />
          </div>

          <button
            className="sidebar-close"
            onClick={onToggle}
            aria-label="Close menu"
          >
            <Icon icon="mdi:close" width={22} height={22} />
          </button>
        </header>

        {/* Scrollable Navigation */}
        <nav className="sidebar-nav-scrollable">

          {menuItems.map((item, index) => (
            <div key={index} className="nav-group">

              <button
                className={`nav-item ${expandedMenus.has(item.label) ? 'nav-expanded' : ''}`}
                onClick={() => toggleMenu(item.label)}
                type="button"
              >
                <div className="nav-item-left">
                  <Icon icon={item.icon} width={18} height={18} className="nav-icon" />

                  {item.label === 'Intellisec' && (
                    <span className="nav-badge">I</span>
                  )}

                  <span className="nav-label">{item.label}</span>
                </div>

                {item.hasSubmenu && (
                  <Icon
                    icon={expandedMenus.has(item.label) ? "mdi:chevron-down" : "mdi:chevron-right"}
                    width={18}
                    height={18}
                    className="nav-arrow"
                  />
                )}
              </button>

              {item.hasSubmenu &&
               expandedMenus.has(item.label) &&
               item.submenu &&
               item.submenu.length > 0 && (
                <div className="submenu-list">
                  {item.submenu.map((subItem: string, subIndex: number) => (
                    <a
                      key={subIndex}
                      href="#"
                      className={`submenu-link ${subItem === 'No recently viewed items' ? 'submenu-disabled' : ''}`}
                      onClick={(e) => e.preventDefault()}
                    >
                      {subItem}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Dock Navigation */}
          <div className="nav-group nav-dock">
            <button className="nav-item" type="button">
              <div className="nav-item-left">
                <Icon icon="mdi:dock-window" width={18} height={18} className="nav-icon" />
                <span className="nav-label">Dock navigation</span>
              </div>
            </button>
          </div>

        </nav>
      </aside>
    </>
  );
}