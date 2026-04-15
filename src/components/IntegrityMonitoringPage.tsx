'use client';

import { useState } from 'react';
import { Icon } from '@iconify/react';

/* ── Mock Data (FAKE) ─────────────────────────────────────── */
const INTEGRITY_EVENTS_DATA = [
  {
    id: 1,
    timestamp: 'Apr 15, 2026 @ 09:44:34.318',
    user: 'Administrator',
    agentId: '008',
    agentName: 'Agent-123',
    fileName: '/etc/passwd',
    action: 'modified',
    ruleId: '550',
    count: 81,
  },
  {
    id: 2,
    timestamp: 'Apr 15, 2026 @ 09:43:22.891',
    user: 'Administrator',
    agentId: '004',
    agentName: 'Agent-ABC',
    fileName: '/var/log/auth.log',
    action: 'modified',
    ruleId: '550',
    count: 17,
  },
  {
    id: 3,
    timestamp: 'Apr 15, 2026 @ 09:42:22.680',
    user: 'SYSTEM',
    agentId: '008',
    agentName: 'Agent-123',
    fileName: '/usr/bin/crontab',
    action: 'modified',
    ruleId: '554',
    count: 69,
  },
  {
    id: 4,
    timestamp: 'Apr 15, 2026 @ 09:41:22.650',
    user: 'root',
    agentId: '004',
    agentName: 'Agent-ABC',
    fileName: '/etc/ssh/sshd_config',
    action: 'modified',
    ruleId: '554',
    count: 33,
  },
  {
    id: 5,
    timestamp: 'Apr 15, 2026 @ 09:40:02.117',
    user: 'SYSTEM',
    agentId: '000',
    agentName: 'Manager-Node',
    fileName: '/tmp/temp_file.txt',
    action: 'added',
    ruleId: '552',
    count: 4,
  },
  {
    id: 6,
    timestamp: 'Apr 15, 2026 @ 09:39:02.117',
    user: 'Administrator',
    agentId: '008',
    agentName: 'Agent-123',
    fileName: '/home/user/config.xml',
    action: 'deleted',
    ruleId: '553',
    count: 12,
  },
  {
    id: 7,
    timestamp: 'Apr 15, 2026 @ 09:38:02.117',
    user: 'admin',
    agentId: '004',
    agentName: 'Agent-ABC',
    fileName: '/etc/nginx/nginx.conf',
    action: 'modified',
    ruleId: '554',
    count: 45,
  },
  {
    id: 8,
    timestamp: 'Apr 15, 2026 @ 09:37:58.234',
    user: 'SYSTEM',
    agentId: '002',
    agentName: 'Agent-XYZ',
    fileName: '/var/www/html/index.html',
    action: 'modified',
    ruleId: '550',
    count: 28,
  },
];

const TOP_USERS_DATA = [
  { name: 'Administrator', agentId: '008', agentName: 'Agent-123', count: 81 },
  { name: 'Administrator', agentId: '004', agentName: 'Agent-ABC', count: 17 },
  { name: 'SYSTEM', agentId: '008', agentName: 'Agent-123', count: 69 },
  { name: 'SYSTEM', agentId: '004', agentName: 'Agent-ABC', count: 33 },
  { name: 'SYSTEM', agentId: '000', agentName: 'Manager-Node', count: 4 },
];

const TOP_AGENTS_INTEGRITY = [
  { name: 'Agent-123', value: 45, color: '#ec4899' },
  { name: 'Agent-ABC', value: 32, color: '#dc2626' },
  { name: 'Agent-XYZ', value: 18, color: '#f97316' },
  { name: 'Agent-Test', value: 5, color: '#eab308' },
];

const RULES_DISTRIBUTION = [
  { name: 'Registry Value Entry', value: 28, color: '#3b82f6' },
  { name: 'Registry Value Deleted', value: 22, color: '#ef4444' },
  { name: 'Modified', value: 35, color: '#ec4899' },
  { name: 'Registry Key Integrity', value: 15, color: '#eab308' },
  { name: 'Registry Key Entry', value: 10, color: '#8b5cf6' },
];

const ACTIONS_PIE = [
  { name: 'modified', value: 65, color: '#ec4899' },
  { name: 'deleted', value: 20, color: '#dc2626' },
  { name: 'added', value: 15, color: '#22c55e' },
];

interface IntegrityMonitoringPageProps {
  onBack?: () => void;
}

export default function IntegrityMonitoringPage({ onBack }: IntegrityMonitoringPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterText, setFilterText] = useState('manager.name: wazuh');
  const [timeRange, setTimeRange] = useState('Last 24 hours');
  const [showDates, setShowDates] = useState(false);
  const [activeTab, setActiveTab] = useState('Dashboard');

  return (
    <div className="integrity-page">
      {/* Page Header */}
      <div className="integrity-header">
        <div className="integrity-header-left">
          {onBack && (
            <button 
              className="back-btn"
              onClick={onBack}
              title="Back to Dashboard"
            >
              <Icon icon="mdi:arrow-left" width={20} height={20} />
              Back
            </button>
          )}
          <h1 className="integrity-title">
            <Icon icon="mdi:file-document-outline" width={28} height={28} className="integrity-icon" />
            Integrity Monitoring
          </h1>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <button 
          className={`tab-btn ${activeTab === 'Inventory' ? 'active' : ''}`}
          onClick={() => setActiveTab('Inventory')}
        >
          Inventory
        </button>
        <button 
          className={`tab-btn ${activeTab === 'Dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('Dashboard')}
        >
          Dashboard
        </button>
        <button 
          className={`tab-btn ${activeTab === 'Events' ? 'active' : ''}`}
          onClick={() => setActiveTab('Events')}
        >
          Events
        </button>
        <div className="tab-actions-right">
          <button className="tab-action-link">
            <Icon icon="mdi:account-search-outline" width={16} height={16} />
            Explore agent
          </button>
          <button className="tab-action-link">
            <Icon icon="mdi:file-document-outline" width={16} height={16} />
            Generate report
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar-events">
        <div className="filter-left-group">
          <button className="filter-icon-btn">
            <Icon icon="mdi:filter-variant" width={18} height={18} />
          </button>
          <input 
            type="text" 
            className="filter-input"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="manager.name: test2"
          />
          <button className="add-filter-btn">+ Add filter</button>
          <input 
            type="text" 
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search"
          />
        </div>
        
        <div className="filter-right-group">
          <button className="dql-btn">DQL</button>
          <select 
            className="time-select"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
          >
            <option>Last 24 hours</option>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
          </select>
          <label className="toggle-label">
            <input 
              type="checkbox" 
              checked={showDates}
              onChange={(e) => setShowDates(e.target.checked)}
            />
            Show dates
          </label>
          <button className="refresh-btn-primary">
            <Icon icon="mdi:refresh" width={16} height={16} />
            Refresh
          </button>
        </div>
      </div>

      {/* Main Chart - Alerts by Action Over Time */}
      <div className="chart-card full-width-chart">
        <div className="chart-card-header">
          <h3>Alerts by action over time</h3>
          <button className="expand-btn">
            <Icon icon="mdi:fullscreen" width={16} height={16} />
          </button>
        </div>
        <div className="chart-content">
          <svg viewBox="0 0 1000 280" className="main-evolution-svg">
            {/* Grid */}
            {[0, 1, 2, 3].map(i => (
              <line key={i} x1="60" y1={30 + i * 60} x2="980" y2={30 + i * 60} stroke="#333" strokeWidth="0.5" />
            ))}
            
            {/* Y-axis */}
            <text x="50" y="35" fontSize="10" fill="#888" textAnchor="end">400</text>
            <text x="50" y="95" fontSize="10" fill="#888" textAnchor="end">300</text>
            <text x="50" y="155" fontSize="10" fill="#888" textAnchor="end">200</text>
            <text x="50" y="215" fontSize="10" fill="#888" textAnchor="end">100</text>
            
            {/* X-axis */}
            {['12:00', '14:00', '16:00', '18:00', '20:00', '22:00', '00:00', '02:00', '04:00', '06:00'].map((time, i) => (
              <text key={time} x={90 + i * 90} y="270" fontSize="9" fill="#888" textAnchor="middle">{time}</text>
            ))}
            
            {/* Area charts - 3 layers */}
            <defs>
              <linearGradient id="areaDeleted" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#dc2626" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#dc2626" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="areaModified" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ec4899" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#ec4899" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="areaAdded" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#22c55e" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#22c55e" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            
            {/* Added (green) - bottom layer */}
            <path d="M 90,250 L 180,245 L 270,240 L 360,238 L 450,235 L 540,230 L 630,228 L 720,225 L 810,220 L 900,218 L 980,250 Z" fill="url(#areaAdded)" />
            
            {/* Modified (pink) - middle layer */}
            <path d="M 90,250 L 180,200 L 270,160 L 360,150 L 450,145 L 540,140 L 630,138 L 720,135 L 810,130 L 900,128 L 980,250 Z" fill="url(#areaModified)" />
            
            {/* Deleted (red) - top layer */}
            <path d="M 90,250 L 180,170 L 270,130 L 360,120 L 450,115 L 540,110 L 630,108 L 720,105 L 810,100 L 900,98 L 980,250 Z" fill="url(#areaDeleted)" />
          </svg>
          
          {/* Legend */}
          <div className="chart-legend-inline">
            <div className="legend-item-small"><span className="legend-dot-small" style={{backgroundColor: '#dc2626'}}></span><span>deleted</span></div>
            <div className="legend-item-small"><span className="legend-dot-small" style={{backgroundColor: '#ec4899'}}></span><span>modified</span></div>
            <div className="legend-item-small"><span className="legend-dot-small" style={{backgroundColor: '#22c55e'}}></span><span>added</span></div>
          </div>
          <div className="chart-xlabel">timestamp per 30 minutes</div>
        </div>
      </div>

      {/* Second Row - Top 5 Agents + Events Summary */}
      <div className="charts-grid second-row-integrity">
        {/* Top 5 Agents Donut */}
        <div className="chart-card">
          <div className="chart-card-header">
            <h3>Top 5 agents</h3>
            <button className="expand-btn">
              <Icon icon="mdi:fullscreen" width={16} height={16} />
            </button>
          </div>
          <div className="chart-content donut-center">
            <svg viewBox="0 0 200 200" className="donut-svg-mitre">
              {(() => {
                let currentAngle = 0;
                const total = TOP_AGENTS_INTEGRITY.reduce((sum, item) => sum + item.value, 0);
                return TOP_AGENTS_INTEGRITY.map((item, index) => {
                  const angle = (item.value / total) * 360;
                  const startAngle = currentAngle;
                  currentAngle += angle;
                  
                  const largeArcFlag = angle > 180 ? 1 : 0;
                  const startX = 100 + 80 * Math.cos((startAngle - 90) * Math.PI / 180);
                  const startY = 100 + 80 * Math.sin((startAngle - 90) * Math.PI / 180);
                  const endX = 100 + 80 * Math.cos((startAngle + angle - 90) * Math.PI / 180);
                  const endY = 100 + 80 * Math.sin((startAngle + angle - 90) * Math.PI / 180);
                  
                  return (
                    <path key={index} d={`M 100 100 L ${startX} ${startY} A 80 80 0 ${largeArcFlag} 1 ${endX} ${endY} Z`} fill={item.color} opacity="0.85" />
                  );
                });
              })()}
              <circle cx="100" cy="100" r="50" fill="#1a1a1a" />
            </svg>
            
            <div className="agents-legend">
              {TOP_AGENTS_INTEGRITY.map(agent => (
                <div key={agent.name} className="agent-legend-item">
                  <span className="agent-dot" style={{backgroundColor: agent.color}}></span>
                  <span className="agent-name">{agent.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Events Summary Line Chart */}
        <div className="chart-card large-chart">
          <div className="chart-card-header">
            <h3>Events summary</h3>
            <button className="expand-btn">
              <Icon icon="mdi:fullscreen" width={16} height={16} />
            </button>
          </div>
          <div className="chart-content">
            <svg viewBox="0 0 600 250" className="evolution-svg">
              {[0, 1, 2, 3, 4].map(i => (
                <line key={i} x1="50" y1={30 + i * 50} x2="580" y2={30 + i * 50} stroke="#333" strokeWidth="0.5" />
              ))}
              
              <text x="45" y="35" fontSize="10" fill="#888" textAnchor="end">500</text>
              <text x="45" y="85" fontSize="10" fill="#888" textAnchor="end">400</text>
              <text x="45" y="135" fontSize="10" fill="#888" textAnchor="end">300</text>
              <text x="45" y="185" fontSize="10" fill="#888" textAnchor="end">200</text>
              <text x="45" y="235" fontSize="10" fill="#888" textAnchor="end">100</text>
              
              {['10:00', '13:00', '16:00', '19:00', '22:00'].map((time, i) => (
                <text key={time} x={90 + i * 100} y="248" fontSize="9" fill="#888" textAnchor="middle">{time}</text>
              ))}
              
              {/* Line chart */}
              <polyline
                points="70,60 120,150 170,155 220,158 270,160 320,162 370,165 420,168 470,140 520,95"
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="chart-xlabel">timestamp per 30 minutes</div>
          </div>
        </div>
      </div>

      {/* Third Row - Rules Distribution + Actions Pie + Top Users Table */}
      <div className="charts-grid third-row-integrity">
        {/* Rules Distribution Donut */}
        <div className="chart-card">
          <div className="chart-card-header">
            <h3>Rules distribution</h3>
            <button className="expand-btn">
              <Icon icon="mdi:fullscreen" width={16} height={16} />
            </button>
          </div>
          <div className="chart-content donut-center">
            <svg viewBox="0 0 200 200" className="donut-svg-mitre">
              {(() => {
                let currentAngle = 0;
                const total = RULES_DISTRIBUTION.reduce((sum, item) => sum + item.value, 0);
                return RULES_DISTRIBUTION.map((item, index) => {
                  const angle = (item.value / total) * 360;
                  const startAngle = currentAngle;
                  currentAngle += angle;
                  
                  const largeArcFlag = angle > 180 ? 1 : 0;
                  const startX = 100 + 80 * Math.cos((startAngle - 90) * Math.PI / 180);
                  const startY = 100 + 80 * Math.sin((startAngle - 90) * Math.PI / 180);
                  const endX = 100 + 80 * Math.cos((startAngle + angle - 90) * Math.PI / 180);
                  const endY = 100 + 80 * Math.sin((startAngle + angle - 90) * Math.PI / 180);
                  
                  return (
                    <path key={index} d={`M 100 100 L ${startX} ${startY} A 80 80 0 ${largeArcFlag} 1 ${endX} ${endY} Z`} fill={item.color} opacity="0.85" />
                  );
                });
              })()}
              <circle cx="100" cy="100" r="50" fill="#1a1a1a" />
            </svg>
            
            <div className="mitre-legend">
              {RULES_DISTRIBUTION.map(rule => (
                <div key={rule.name} className="mitre-legend-item">
                  <span className="mitre-dot" style={{backgroundColor: rule.color}}></span>
                  <span className="mitre-name">{rule.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Actions Pie Chart */}
        <div className="chart-card">
          <div className="chart-card-header">
            <h3>Actions</h3>
            <button className="expand-btn">
              <Icon icon="mdi:fullscreen" width={16} height={16} />
            </button>
          </div>
          <div className="chart-content donut-center">
            <svg viewBox="0 0 200 200" className="donut-svg-mitre">
              {(() => {
                let currentAngle = 0;
                const total = ACTIONS_PIE.reduce((sum, item) => sum + item.value, 0);
                return ACTIONS_PIE.map((item, index) => {
                  const angle = (item.value / total) * 360;
                  const startAngle = currentAngle;
                  currentAngle += angle;
                  
                  const largeArcFlag = angle > 180 ? 1 : 0;
                  const startX = 100 + 80 * Math.cos((startAngle - 90) * Math.PI / 180);
                  const startY = 100 + 80 * Math.sin((startAngle - 90) * Math.PI / 180);
                  const endX = 100 + 80 * Math.cos((startAngle + angle - 90) * Math.PI / 180);
                  const endY = 100 + 80 * Math.sin((startAngle + angle - 90) * Math.PI / 180);
                  
                  return (
                    <path key={index} d={`M 100 100 L ${startX} ${startY} A 80 80 0 ${largeArcFlag} 1 ${endX} ${endY} Z`} fill={item.color} opacity="0.85" />
                  );
                });
              })()}
              <circle cx="100" cy="100" r="50" fill="#1a1a1a" />
            </svg>
            
            <div className="mitre-legend">
              {ACTIONS_PIE.map(action => (
                <div key={action.name} className="mitre-legend-item">
                  <span className="mitre-dot" style={{backgroundColor: action.color}}></span>
                  <span className="mitre-name">{action.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
{/* Top Users Table */}
<div className="chart-card table-card">
  <div className="chart-card-header">
    <h3>Top 5 users</h3>
    <button className="expand-btn">
      <Icon icon="mdi:fullscreen" width={16} height={16} />
    </button>
  </div>
  <div className="table-wrapper-small">
    <table className="users-table">
      <thead>
        <tr>
          <th>User</th>
          <th>Agent ID</th>
          <th>Agent name</th>
          <th>Count</th>
        </tr>
      </thead>
      <tbody>
        {TOP_USERS_DATA.map((userData, idx) => (  // ← Changed 'user' to 'userData'
          <tr key={idx} className="user-row">
            <td className="user-cell">{userData.name}</td>       {/* ← Fixed: userData.name */}
            <td className="agent-id-cell">{userData.agentId}</td>
            <td className="agent-name-cell">{userData.agentName}</td>
            <td className="count-cell">{userData.count}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
  
          {/* Pagination */}
          <div className="mini-pagination">
            <span className="rows-info">Showing 5 of 204 results</span>
            <div className="page-controls-mini">
              <button className="page-nav-btn" disabled><Icon icon="mdi:chevron-left" width={14} height={14} /></button>
              <span className="current-page">1</span>
              <button className="page-num-btn">2</button>
              <button className="page-nav-btn"><Icon icon="mdi:chevron-right" width={14} height={14} /></button>
            </div>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style jsx global>{`
        .integrity-page {
          padding: 24px;
          color: #ffffff;
          min-height: calc(100vh - 200px);
        }

        .integrity-header {
          margin-bottom: 20px;
        }

        .integrity-header-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .back-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          background: transparent;
          border: 1px solid #444;
          color: #ccc;
          border-radius: 6px;
          cursor: pointer;
          font-size: 14px;
          transition: all 0.2s ease;
        }

        .back-btn:hover {
          background: rgba(220, 38, 38, 0.1);
          border-color: #dc2626;
          color: #fff;
          transform: translateX(-4px);
        }

        .integrity-title {
          font-size: 28px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 0;
        }

        .integrity-icon {
          color: #dc2626;
        }

        /* Tab Navigation */
        .tab-navigation {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
          border-bottom: 1px solid #333;
          padding-bottom: 12px;
        }

        .tab-btn {
          padding: 8px 20px;
          background: transparent;
          border: none;
          color: #999;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          border-bottom: 2px solid transparent;
        }

        .tab-btn:hover { color: #fff; }
        .tab-btn.active { color: #3b82f6; border-bottom-color: #3b82f6; }

        .tab-actions-right {
          margin-left: auto;
          display: flex;
          gap: 16px;
        }

        .tab-action-link {
          display: flex;
          align-items: center;
          gap: 6px;
          background: none;
          border: none;
          color: #3b82f6;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .tab-action-link:hover { color: #60a5fa; }

        /* Filter Bar */
        .filter-bar-events {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
          padding: 12px 16px;
          background: rgba(0, 0, 0, 0.3);
          border-radius: 8px;
          border: 1px solid #333;
        }

        .filter-left-group {
          display: flex;
          align-items: center;
          gap: 10px;
          flex: 1;
        }

        .add-filter-btn {
          padding: 7px 14px;
          background: transparent;
          border: 1px solid #3b82f6;
          color: #3b82f6;
          border-radius: 5px;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .add-filter-btn:hover { background: rgba(59, 130, 246, 0.1); }

        .filter-icon-btn {
          background: transparent;
          border: 1px solid #444;
          color: #999;
          padding: 7px 10px;
          border-radius: 5px;
          cursor: pointer;
          display: flex;
          align-items: center;
          transition: all 0.2s;
        }

        .filter-icon-btn:hover { border-color: #dc2626; color: #dc2626; }

        .filter-input, .search-input {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid #444;
          color: #fff;
          padding: 8px 12px;
          border-radius: 5px;
          font-size: 13px;
          outline: none;
          transition: all 0.2s;
        }

        .filter-input:focus, .search-input:focus {
          border-color: #dc2626;
          box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
        }

        .filter-input { width: 240px; }
        .search-input { width: 200px; }

        .filter-right-group {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .dql-btn {
          padding: 7px 14px;
          background: transparent;
          border: 1px solid #444;
          color: #999;
          border-radius: 5px;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .dql-btn:hover { border-color: #3b82f6; color: #3b82f6; }

        .time-select {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid #444;
          color: #fff;
          padding: 7px 10px;
          border-radius: 5px;
          font-size: 13px;
          cursor: pointer;
          outline: none;
        }

        .toggle-label {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          color: #ccc;
          cursor: pointer;
        }

        .refresh-btn-primary {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          background: #2563eb;
          border: none;
          color: #fff;
          border-radius: 5px;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .refresh-btn-primary:hover {
          background: #1d4ed8;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
        }

        /* Charts Grid Layouts */
        .full-width-chart {
          grid-column: span 2;
        }

        .charts-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 20px;
        }

        .charts-grid.second-row-integrity {
          grid-template-columns: 1fr 2fr;
        }

        .charts-grid.third-row-integrity {
          grid-template-columns: 1fr 1fr 1.5fr;
        }

        /* Chart Cards */
        .chart-card {
          background: linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%);
          border: 1px solid rgba(220, 38, 38, 0.2);
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        }

        .chart-card.large-chart, .chart-card.table-card {
          grid-column: span 1;
        }

        .chart-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .chart-card-header h3 {
          font-size: 15px;
          font-weight: 600;
          margin: 0;
          color: #ddd;
        }

        .expand-btn {
          background: transparent;
          border: 1px solid #444;
          color: #999;
          padding: 5px 8px;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          transition: all 0.2s;
        }

        .expand-btn:hover { border-color: #dc2626; color: #dc2626; }

        .chart-content { position: relative; }
        .donut-center { display: flex; flex-direction: column; align-items: center; gap: 16px; }

        .donut-svg-mitre { width: 200px; height: 200px; }
        .main-evolution-svg, .evolution-svg { width: 100%; height: auto; }

        /* Legends */
        .chart-legend-inline {
          display: flex;
          justify-content: flex-start;
          gap: 16px;
          margin-top: 12px;
          flex-wrap: wrap;
        }

        .legend-item-small {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          color: #aaa;
        }

        .legend-dot-small { width: 8px; height: 8px; border-radius: 50%; }

        .mitre-legend, .agents-legend {
          display: flex;
          flex-direction: column;
          gap: 6px;
          max-height: 180px;
          overflow-y: auto;
        }

        .mitre-legend-item, .agent-legend-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          color: #ccc;
        }

        .mitre-dot, .agent-dot {
          width: 10px;
          height: 10px;
          border-radius: 3px;
          flex-shrink: 0;
        }

        .mitre-name, .agent-name {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .chart-xlabel {
          text-align: right;
          font-size: 10px;
          color: #666;
          margin-top: 8px;
        }

        /* Users Table */
        .table-wrapper-small {
          overflow-x: auto;
          border-radius: 8px;
          border: 1px solid #333;
          margin-bottom: 12px;
        }

        .users-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 12px;
        }

        .users-table thead {
          background: rgba(0, 0, 0, 0.4);
        }

        .users-table th {
          padding: 10px;
          text-align: left;
          font-weight: 600;
          color: #999;
          border-bottom: 2px solid #333;
          white-space: nowrap;
        }

        .users-table tbody tr {
          border-bottom: 1px solid #222;
          transition: background 0.2s;
        }

        .user-row:hover { background: rgba(220, 38, 38, 0.05); }
        .users-table td { padding: 10px 8px; color: #ddd; }

        .user-cell { font-weight: 500; }
        .agent-id-cell { font-family: monospace; color: #14b8a6; font-weight: 600; }
        .agent-name-cell { color: #ccc; }
        .count-cell { font-family: monospace; font-weight: 700; color: #3b82f6; }

        /* Mini Pagination */
        .mini-pagination {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px solid #333;
        }

        .rows-info { font-size: 11px; color: #888; }

        .page-controls-mini {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .page-nav-btn {
          background: transparent;
          border: 1px solid #444;
          color: #999;
          padding: 4px 8px;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          transition: all 0.2s;
        }

        .page-nav-btn:not(:disabled):hover { border-color: #dc2626; color: #dc2626; }
        .page-nav-btn:disabled { opacity: 0.3; cursor: not-allowed; }

        .current-page {
          padding: 4px 10px;
          background: rgba(220, 38, 38, 0.15);
          border: 1px solid #dc2626;
          color: #dc2626;
          border-radius: 4px;
          font-weight: 600;
          font-size: 12px;
        }

        .page-num-btn {
          padding: 4px 8px;
          background: transparent;
          border: 1px solid #444;
          color: #ccc;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
          transition: all 0.2s;
        }

        .page-num-btn:hover { border-color: #dc2626; color: #dc2626; }

        /* Responsive */
        @media (max-width: 1200px) {
          .charts-grid, .charts-grid.second-row-integrity, .charts-grid.third-row-integrity {
            grid-template-columns: 1fr;
          }
          
          .full-width-chart, .chart-card.large-chart, .chart-card.table-card {
            grid-column: span 1;
          }
        }

        @media (max-width: 768px) {
          .integrity-page { padding: 16px; }
          .filter-bar-events { flex-direction: column; }
          .filter-left-group, .filter-right-group { width: 100%; flex-wrap: wrap; }
          .filter-input, .search-input { width: 100%; flex: 1; }
          .tab-navigation { flex-wrap: wrap; }
          .tab-actions-right { width: 100%; margin-top: 8px; justify-content: flex-start; }
        }
      `}</style>
    </div>
  );
}