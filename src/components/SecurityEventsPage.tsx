'use client';

import { useState } from 'react';
import { Icon } from '@iconify/react';

/* ── Mock Data (FAKE - No Real User Info) ─────────────── */
const SECURITY_EVENTS_DATA = [
  {
    id: 1,
    timestamp: 'Apr 15, 2026 @ 09:44:34.318',
    agentId: '001',
    agentName: 'Agent-ABC',
    technique: 'T1078',
    tactic: 'Defense Evasion, Persistence, Privilege Escalation, Initial Access',
    description: 'Windows logon success detected.',
    level: 3,
    ruleId: '60106',
    status: 'active' as const,
  },
  {
    id: 2,
    timestamp: 'Apr 15, 2026 @ 09:44:22.891',
    agentId: '001',
    agentName: 'Agent-ABC',
    technique: 'T1078',
    tactic: 'Defense Evasion, Persistence, Privilege Escalation, Initial Access',
    description: 'Multiple authentication attempts detected.',
    level: 3,
    ruleId: '60106',
    status: 'active' as const,
  },
  {
    id: 3,
    timestamp: 'Apr 15, 2026 @ 09:44:22.680',
    agentId: '001',
    agentName: 'Agent-ABC',
    technique: 'T1078',
    tactic: 'Defense Evasion, Persistence, Privilege Escalation, Initial Access',
    description: 'Suspicious login pattern identified.',
    level: 3,
    ruleId: '60106',
    status: 'active' as const,
  },
  {
    id: 4,
    timestamp: 'Apr 15, 2026 @ 09:44:22.650',
    agentId: '001',
    agentName: 'Agent-ABC',
    technique: 'T1078',
    tactic: 'Defense Evasion, Persistence, Privilege Escalation, Initial Access',
    description: 'User account authentication event logged.',
    level: 3,
    ruleId: '60106',
    status: 'active' as const,
  },
  {
    id: 5,
    timestamp: 'Apr 15, 2026 @ 09:44:02.117',
    agentId: '000',
    agentName: 'Manager-Node',
    technique: 'T1548.003',
    tactic: 'Privilege Escalation, Defense Evasion',
    description: 'Successful sudo to ROOT executed.',
    level: 7,
    ruleId: '5402',
    status: 'critical' as const,
  },
  {
    id: 6,
    timestamp: 'Apr 15, 2026 @ 09:44:02.117',
    agentId: '000',
    agentName: 'Manager-Node',
    technique: '',
    tactic: '',
    description: 'PAM: Login session closed.',
    level: 3,
    ruleId: '5502',
    status: 'active' as const,
  },
  {
    id: 7,
    timestamp: 'Apr 15, 2026 @ 09:44:02.117',
    agentId: '000',
    agentName: 'Manager-Node',
    technique: 'T1078',
    tactic: 'Defense Evasion, Persistence, Privilege Escalation, Initial Access',
    description: 'PAM: Login session opened.',
    level: 3,
    ruleId: '5501',
    status: 'active' as const,
  },
  {
    id: 8,
    timestamp: 'Apr 15, 2026 @ 09:44:02.117',
    agentId: '000',
    agentName: 'Manager-Node',
    technique: 'T1078',
    tactic: 'Defense Evasion, Persistence, Privilege Escalation, Initial Access',
    description: 'PAM: Login session opened - elevated privileges detected.',
    level: 5,
    ruleId: '5501',
    status: 'warning' as const,
  },
  {
    id: 9,
    timestamp: 'Apr 15, 2026 @ 09:44:02.117',
    agentId: '000',
    agentName: 'Manager-Node',
    technique: 'T1078 T1021',
    tactic: 'Defense Evasion, Persistence, Privilege Escalation, Initial Access, Lateral Movement',
    description: 'SSH authentication success - remote connection established.',
    level: 4,
    ruleId: '5715',
    status: 'warning' as const,
  },
  {
    id: 10,
    timestamp: 'Apr 15, 2026 @ 09:43:58.234',
    agentId: '002',
    agentName: 'Agent-123',
    technique: 'T1059',
    tactic: 'Execution',
    description: 'Command line execution detected - PowerShell script run.',
    level: 6,
    ruleId: '61032',
    status: 'critical' as const,
  },
];

const MITRE_ATTACK_DATA = [
  { name: 'Valid Accounts', value: 35, color: '#22c55e' },
  { name: 'Modify Registry', value: 28, color: '#eab308' },
  { name: 'Sudo/Sudo Caching', value: 22, color: '#f97316' },
  { name: 'Remote Services', value: 18, color: '#ef4444' },
  { name: 'Stored Data Manipulation', value: 15, color: '#06b6d4' },
  { name: 'Data Destruction', value: 12, color: '#8b5cf6' },
  { name: 'File Deletion', value: 10, color: '#ec4899' },
  { name: 'Password Guessing', value: 8, color: '#14b8a6' },
  { name: 'SSH', value: 7, color: '#6366f1' },
  { name: 'Account Access Remotely', value: 5, color: '#84cc16' },
];

const TOP_AGENTS_DATA = [
  { name: 'Agent-ABC', value: 45, color: '#8b5cf6' },
  { name: 'Agent-123', value: 32, color: '#ec4899' },
  { name: 'Agent-XYZ', value: 18, color: '#dc2626' },
  { name: 'Agent-Test', value: 12, color: '#f97316' },
  { name: 'Agent-Demo', value: 5, color: '#eab308' },
];

interface SecurityEventsPageProps {
  onBack?: () => void;
}

export default function SecurityEventsPage({ onBack }: SecurityEventsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterText, setFilterText] = useState('manager.name: test');
  const [timeRange, setTimeRange] = useState('Last 24 hours');
  const [showDates, setShowDates] = useState(false);

  // Calculate statistics
  const totalEvents = 5552;
  const highSeverityAlerts = 1;
  const authFailures = 23;
  const authSuccess = 2513;

  return (
    <div className="security-events-page">
      {/* Page Header */}
      <div className="events-header">
        <div className="events-header-left">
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
          <h1 className="events-title">
            <Icon icon="mdi:shield-alert" width={28} height={28} className="events-icon" />
            Security Events
          </h1>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <button className="tab-btn active">Dashboard</button>
        <button className="tab-btn">Events</button>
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
            placeholder="manager.name: test"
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
            <option>Last hour</option>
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

      {/* Statistics Cards */}
      <div className="stats-cards-row">
        <div className="stat-card-event">
          <div className="stat-label-event">Total</div>
          <div className="stat-value-event stat-total">{totalEvents.toLocaleString()}</div>
        </div>
        <div className="stat-card-event">
          <div className="stat-label-event">Level 12 or above alerts</div>
          <div className="stat-value-event stat-high-severity">{highSeverityAlerts}</div>
        </div>
        <div className="stat-card-event">
          <div className="stat-label-event">Authentication failure</div>
          <div className="stat-value-event stat-auth-failure">{authFailures}</div>
        </div>
        <div className="stat-card-event">
          <div className="stat-label-event">Authentication success</div>
          <div className="stat-value-event stat-auth-success">{authSuccess.toLocaleString()}</div>
        </div>
      </div>

      {/* Charts Grid - Row 1 */}
      <div className="charts-grid">
        {/* Alert Level Evolution Chart */}
        <div className="chart-card large-chart">
          <div className="chart-card-header">
            <h3>Alert level evolution</h3>
            <button className="expand-btn">
              <Icon icon="mdi:fullscreen" width={16} height={16} />
            </button>
          </div>
          <div className="chart-content">
            <svg viewBox="0 0 600 250" className="evolution-svg">
              {/* Grid lines */}
              {[0, 1, 2, 3, 4].map(i => (
                <line key={i} x1="50" y1={30 + i * 50} x2="580" y2={30 + i * 50} stroke="#333" strokeWidth="0.5" />
              ))}
              
              {/* Y-axis labels */}
              <text x="45" y="35" fontSize="10" fill="#888" textAnchor="end">500</text>
              <text x="45" y="85" fontSize="10" fill="#888" textAnchor="end">400</text>
              <text x="45" y="135" fontSize="10" fill="#888" textAnchor="end">300</text>
              <text x="45" y="185" fontSize="10" fill="#888" textAnchor="end">200</text>
              <text x="45" y="235" fontSize="10" fill="#888" textAnchor="end">100</text>
              
              {/* X-axis labels */}
              <text x="90" y="248" fontSize="9" fill="#888" textAnchor="middle">12:00</text>
              <text x="170" y="248" fontSize="9" fill="#888" textAnchor="middle">15:00</text>
              <text x="250" y="248" fontSize="9" fill="#888" textAnchor="middle">18:00</text>
              <text x="330" y="248" fontSize="9" fill="#888" textAnchor="middle">21:00</text>
              <text x="410" y="248" fontSize="9" fill="#888" textAnchor="middle">00:00</text>
              <text x="490" y="248" fontSize="9" fill="#888" textAnchor="middle">03:00</text>
              <text x="540" y="248" fontSize="9" fill="#888" textAnchor="middle">06:00</text>
              
              {/* Area chart layers */}
              <defs>
                <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#dc2626" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#dc2626" stopOpacity="0.05" />
                </linearGradient>
                <linearGradient id="areaGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#eab308" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#eab308" stopOpacity="0.05" />
                </linearGradient>
              </defs>
              
              {/* Red area (level 12+) */}
              <path
                d="M 70,220 L 100,210 L 130,180 L 160,120 L 190,140 L 220,200 L 250,215 L 280,218 L 310,216 L 340,212 L 370,208 L 400,205 L 430,202 L 460,198 L 490,195 L 520,192 L 550,190 L 550,230 L 70,230 Z"
                fill="url(#areaGradient)"
              />
              
              {/* Yellow area (medium) */}
              <path
                d="M 70,225 L 100,222 L 130,215 L 160,180 L 190,190 L 220,218 L 250,224 L 280,226 L 310,225 L 340,223 L 370,220 L 400,218 L 430,216 L 460,214 L 490,212 L 520,210 L 550,208 L 550,230 L 70,230 Z"
                fill="url(#areaGradient2)"
              />
              
              {/* Line on top */}
              <polyline
                points="70,220 100,210 130,180 160,120 190,140 220,200 250,215 280,218 310,216 340,212 370,208 400,205 430,202 460,198 490,195 520,192 550,190"
                fill="none"
                stroke="#dc2626"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            
            {/* Legend */}
            <div className="chart-legend-inline">
              {[3, 5, 9, 10, 12, 4, 6, 7].map((level, idx) => (
                <div key={level} className="legend-item-small">
                  <span 
                    className="legend-dot-small" 
                    style={{backgroundColor: ['#14b8a6', '#eab308', '#f97316', '#ef4444', '#dc2626', '#8b5cf6', '#06b6d4', '#ec4899'][idx]}}
                  ></span>
                  <span>{level}</span>
                </div>
              ))}
            </div>
            <div className="chart-xlabel">timestamp per 30 minutes</div>
          </div>
        </div>

        {/* Top MITRE ATT&CKs Donut */}
        <div className="chart-card">
          <div className="chart-card-header">
            <h3>Top MITRE ATT&CKs</h3>
            <button className="expand-btn">
              <Icon icon="mdi:fullscreen" width={16} height={16} />
            </button>
          </div>
          <div className="chart-content donut-center">
            <svg viewBox="0 0 200 200" className="donut-svg-mitre">
              {(() => {
                let currentAngle = 0;
                const total = MITRE_ATTACK_DATA.reduce((sum, item) => sum + item.value, 0);
                return MITRE_ATTACK_DATA.map((item, index) => {
                  const percentage = (item.value / total) * 100;
                  const angle = (item.value / total) * 360;
                  const startAngle = currentAngle;
                  currentAngle += angle;
                  
                  const largeArcFlag = angle > 180 ? 1 : 0;
                  const startX = 100 + 80 * Math.cos((startAngle - 90) * Math.PI / 180);
                  const startY = 100 + 80 * Math.sin((startAngle - 90) * Math.PI / 180);
                  const endX = 100 + 80 * Math.cos((startAngle + angle - 90) * Math.PI / 180);
                  const endY = 100 + 80 * Math.sin((startAngle + angle - 90) * Math.PI / 180);
                  
                  return (
                    <path
                      key={index}
                      d={`M 100 100 L ${startX} ${startY} A 80 80 0 ${largeArcFlag} 1 ${endX} ${endY} Z`}
                      fill={item.color}
                      opacity="0.85"
                      style={{transition: 'opacity 0.2s'}}
                      onMouseEnter={(e) => {(e.currentTarget as SVGPathElement).setAttribute('opacity', '1')}}
                      onMouseLeave={(e) => {(e.currentTarget as SVGPathElement).setAttribute('opacity', '0.85')}}
                    />
                  );
                });
              })()}
              <circle cx="100" cy="100" r="50" fill="#1a1a1a" />
            </svg>
            
            <div className="mitre-legend">
              {MITRE_ATTACK_DATA.slice(0, 8).map(item => (
                <div key={item.name} className="mitre-legend-item">
                  <span className="mitre-dot" style={{backgroundColor: item.color}}></span>
                  <span className="mitre-name">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid - Row 2 */}
      <div className="charts-grid second-row">
        {/* Top 5 Agents Donut */}
        <div className="chart-card">
          <div className="chart-card-header">
            <h3>Top 5 agents</h3>
            <button className="expand-btn">
              <Icon icon="mdi:fullscreen" width={16} height={16} />
            </button>
          </div>
          <div className="chart-content donut-center">
            <svg viewBox="0 0 200 200" className="donut-svg-agents">
              {(() => {
                let currentAngle = 0;
                const total = TOP_AGENTS_DATA.reduce((sum, item) => sum + item.value, 0);
                return TOP_AGENTS_DATA.map((item, index) => {
                  const angle = (item.value / total) * 360;
                  const startAngle = currentAngle;
                  currentAngle += angle;
                  
                  const largeArcFlag = angle > 180 ? 1 : 0;
                  const startX = 100 + 80 * Math.cos((startAngle - 90) * Math.PI / 180);
                  const startY = 100 + 80 * Math.sin((startAngle - 90) * Math.PI / 180);
                  const endX = 100 + 80 * Math.cos((startAngle + angle - 90) * Math.PI / 180);
                  const endY = 100 + 80 * Math.sin((startAngle + angle - 90) * Math.PI / 180);
                  
                  return (
                    <path
                      key={index}
                      d={`M 100 100 L ${startX} ${startY} A 80 80 0 ${largeArcFlag} 1 ${endX} ${endY} Z`}
                      fill={item.color}
                      opacity="0.85"
                    />
                  );
                });
              })()}
              <circle cx="100" cy="100" r="50" fill="#1a1a1a" />
            </svg>
            
            <div className="agents-legend">
              {TOP_AGENTS_DATA.map(agent => (
                <div key={agent.name} className="agent-legend-item">
                  <span className="agent-dot" style={{backgroundColor: agent.color}}></span>
                  <span className="agent-name">{agent.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alerts Evolution Bar Chart */}
        <div className="chart-card large-chart">
          <div className="chart-card-header">
            <h3>Alerts evolution – Top 5 agents</h3>
            <button className="expand-btn">
              <Icon icon="mdi:fullscreen" width={16} height={16} />
            </button>
          </div>
          <div className="chart-content">
            <svg viewBox="0 0 600 250" className="bar-svg">
              {/* Grid */}
              {[0, 1, 2, 3, 4].map(i => (
                <line key={i} x1="50" y1={30 + i * 50} x2="580" y2={30 + i * 50} stroke="#333" strokeWidth="0.5" />
              ))}
              
              {/* Y-axis */}
              <text x="45" y="35" fontSize="10" fill="#888" textAnchor="end">500</text>
              <text x="45" y="85" fontSize="10" fill="#888" textAnchor="end">400</text>
              <text x="45" y="135" fontSize="10" fill="#888" textAnchor="end">300</text>
              <text x="45" y="185" fontSize="10" fill="#888" textAnchor="end">200</text>
              <text x="45" y="235" fontSize="10" fill="#888" textAnchor="end">100</text>
              
              {/* X-axis */}
              {['12:00', '15:00', '18:00', '21:00', '00:00', '03:00', '06:00'].map((time, i) => (
                <text key={time} x={90 + i * 75} y="248" fontSize="9" fill="#888" textAnchor="middle">{time}</text>
              ))}
              
              {/* Stacked bars */}
              {Array.from({length: 20}).map((_, i) => {
                const x = 75 + i * 27;
                const heights = [Math.random() * 80 + 20, Math.random() * 60 + 10, Math.random() * 40 + 5, Math.random() * 30, Math.random() * 20];
                let yOffset = 230;
                return heights.map((height, j) => {
                  const h = height;
                  yOffset -= h;
                  return (
                    <rect
                      key={`${i}-${j}`}
                      x={x}
                      y={yOffset}
                      width="20"
                      height={h}
                      fill={['#8b5cf6', '#ec4899', '#dc2626', '#f97316', '#eab308'][j]}
                      opacity="0.85"
                      rx="1"
                    />
                  );
                });
              })}
            </svg>
            
            <div className="bar-legend">
              {TOP_AGENTS_DATA.map(agent => (
                <div key={agent.name} className="bar-legend-item">
                  <span className="bar-dot" style={{backgroundColor: agent.color}}></span>
                  <span>{agent.name}</span>
                </div>
              ))}
            </div>
            <div className="chart-xlabel">timestamp per 30 minutes</div>
          </div>
        </div>
      </div>

      {/* Security Alerts Table */}
      <div className="alerts-table-section">
        <div className="table-header-section">
          <h2 className="table-title-main">Security Alerts</h2>
          <button className="expand-table-btn">
            <Icon icon="mdi:arrow-expand-all" width={16} height={16} />
          </button>
        </div>

        <div className="table-wrapper">
          <table className="alerts-table">
            <thead>
              <tr>
                <th className="sortable-th">
                  Time ↓
                </th>
                <th>Agent</th>
                <th>Agent name</th>
                <th>Technique(s)</th>
                <th>Tactic(s)</th>
                <th>Description</th>
                <th>Level</th>
                <th>Rule ID</th>
              </tr>
            </thead>
            <tbody>
              {SECURITY_EVENTS_DATA.map(event => (
                <tr key={event.id} className="alert-row">
                  <td className="time-cell">
                    <button className="expand-row-btn">
                      <Icon icon="mdi:chevron-right" width={14} height={14} />
                    </button>
                    <span>{event.timestamp}</span>
                  </td>
                  <td className="agent-id-cell">{event.agentId}</td>
                  <td className="agent-name-cell">{event.agentName}</td>
                  <td className="technique-cell">
                    {event.technique && (
                      <span className="technique-badge">{event.technique}</span>
                    )}
                  </td>
                  <td className="tactic-cell">
                    <span className="tactic-text">{event.tactic}</span>
                  </td>
                  <td className="description-cell">{event.description}</td>
                  <td className="level-cell">
                    <span className={`level-badge level-${event.level}`}>{event.level}</span>
                  </td>
                  <td className="rule-id-cell">
                    <span className="rule-id-link">{event.ruleId}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pagination-footer">
          <div className="rows-per-page-select">
            Rows per page:
            <select className="rows-select">
              <option>10</option>
              <option>25</option>
              <option>50</option>
            </select>
          </div>
          
          <div className="pagination-controls">
            <button className="page-nav-btn" disabled>
              <Icon icon="mdi:chevron-left" width={16} height={16} />
            </button>
            <span className="current-page">1</span>
            {[2, 3, 4, 5].map(page => (
              <button key={page} className="page-num-btn">{page}</button>
            ))}
            <span className="dots">...</span>
            <button className="page-num-btn">556</button>
            <button className="page-nav-btn">
              <Icon icon="mdi:chevron-right" width={16} height={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style jsx global>{`
        .security-events-page {
          padding: 24px;
          color: #ffffff;
          min-height: calc(100vh - 200px);
        }

        .events-header {
          margin-bottom: 20px;
        }

        .events-header-left {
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

        .events-title {
          font-size: 28px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 0;
        }

        .events-icon {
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

        .tab-btn:hover {
          color: #fff;
        }

        .tab-btn.active {
          color: #3b82f6;
          border-bottom-color: #3b82f6;
        }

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

        .tab-action-link:hover {
          color: #60a5fa;
        }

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

        .add-filter-btn:hover {
          background: rgba(59, 130, 246, 0.1);
        }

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

        .filter-icon-btn:hover {
          border-color: #dc2626;
          color: #dc2626;
        }

        .filter-input,
        .search-input {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid #444;
          color: #fff;
          padding: 8px 12px;
          border-radius: 5px;
          font-size: 13px;
          outline: none;
          transition: all 0.2s;
        }

        .filter-input:focus,
        .search-input:focus {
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

        .dql-btn:hover {
          border-color: #3b82f6;
          color: #3b82f6;
        }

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

        .toggle-label input[type="checkbox"] {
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

        /* Stats Cards */
        .stats-cards-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
          margin-bottom: 24px;
        }

        .stat-card-event {
          background: linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%);
          border: 1px solid rgba(220, 38, 38, 0.2);
          border-radius: 10px;
          padding: 20px;
          text-align: center;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
          transition: transform 0.3s ease;
        }

        .stat-card-event:hover {
          transform: translateY(-3px);
        }

        .stat-label-event {
          font-size: 12px;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
        }

        .stat-value-event {
          font-size: 32px;
          font-weight: 700;
        }

        .stat-total { color: #3b82f6; }
        .stat-high-severity { color: #dc2626; }
        .stat-auth-failure { color: #ef4444; }
        .stat-auth-success { color: #22c55e; }

        /* Charts Grid */
        .charts-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 20px;
          margin-bottom: 20px;
        }

        .charts-grid.second-row {
          grid-template-columns: 1fr 2fr;
        }

        .chart-card {
          background: linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%);
          border: 1px solid rgba(220, 38, 38, 0.2);
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        }

        .chart-card.large-chart {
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

        .expand-btn:hover {
          border-color: #dc2626;
          color: #dc2626;
        }

        .chart-content {
          position: relative;
        }

        .donut-center {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .donut-svg-mitre,
        .donut-svg-agents {
          width: 200px;
          height: 200px;
        }

        .evolution-svg,
        .bar-svg {
          width: 100%;
          height: auto;
        }

        /* Legends */
        .chart-legend-inline {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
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

        .legend-dot-small {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .mitre-legend,
        .agents-legend {
          display: flex;
          flex-direction: column;
          gap: 6px;
          max-height: 200px;
          overflow-y: auto;
        }

        .mitre-legend-item,
        .agent-legend-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          color: #ccc;
        }

        .mitre-dot,
        .agent-dot {
          width: 10px;
          height: 10px;
          border-radius: 3px;
          flex-shrink: 0;
        }

        .mitre-name,
        .agent-name {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .bar-legend {
          display: flex;
          justify-content: flex-end;
          gap: 16px;
          margin-top: 12px;
          flex-wrap: wrap;
        }

        .bar-legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          color: #aaa;
        }

        .bar-dot {
          width: 10px;
          height: 10px;
          border-radius: 2px;
        }

        .chart-xlabel {
          text-align: right;
          font-size: 10px;
          color: #666;
          margin-top: 8px;
        }

        /* Alerts Table */
        .alerts-table-section {
          background: linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%);
          border: 1px solid rgba(220, 38, 38, 0.2);
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        }

        .table-header-section {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .table-title-main {
          font-size: 18px;
          font-weight: 600;
          margin: 0;
        }

        .expand-table-btn {
          background: transparent;
          border: 1px solid #444;
          color: #999;
          padding: 6px 10px;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          transition: all 0.2s;
        }

        .expand-table-btn:hover {
          border-color: #dc2626;
          color: #dc2626;
        }

        .table-wrapper {
          overflow-x: auto;
          border-radius: 8px;
          border: 1px solid #333;
        }

        .alerts-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
        }

        .alerts-table thead {
          background: rgba(0, 0, 0, 0.4);
        }

        .alerts-table th {
          padding: 12px;
          text-align: left;
          font-weight: 600;
          color: #999;
          border-bottom: 2px solid #333;
          white-space: nowrap;
        }

        .sortable-th {
          cursor: pointer;
          user-select: none;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .alerts-table tbody tr {
          border-bottom: 1px solid #222;
          transition: background 0.2s;
        }

        .alert-row:hover {
          background: rgba(220, 38, 38, 0.05);
        }

        .alerts-table td {
          padding: 12px;
          color: #ddd;
          vertical-align: middle;
        }

        .time-cell {
          display: flex;
          align-items: center;
          gap: 8px;
          white-space: nowrap;
          font-family: monospace;
          font-size: 12px;
        }

        .expand-row-btn {
          background: transparent;
          border: none;
          color: #666;
          padding: 2px;
          cursor: pointer;
          display: flex;
          transition: all 0.2s;
        }

        .expand-row-btn:hover {
          color: #dc2626;
        }

        .agent-id-cell {
          font-family: monospace;
          font-weight: 600;
          color: #14b8a6;
        }

        .agent-name-cell {
          font-weight: 500;
        }

        .technique-cell {
          white-space: nowrap;
        }

        .technique-badge {
          display: inline-block;
          padding: 3px 8px;
          background: rgba(59, 130, 246, 0.15);
          border: 1px solid rgba(59, 130, 246, 0.3);
          color: #3b82f6;
          border-radius: 4px;
          font-size: 11px;
          font-family: monospace;
          font-weight: 500;
        }

        .tactic-cell {
          max-width: 250px;
        }

        .tactic-text {
          font-size: 11px;
          color: #aaa;
          line-height: 1.4;
        }

        .description-cell {
          font-size: 12px;
          color: #ccc;
        }

        .level-cell {
          white-space: nowrap;
        }

        .level-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 28px;
          height: 24px;
          padding: 0 8px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 700;
          font-family: monospace;
        }

        .level-3 { background: rgba(34, 197, 94, 0.15); color: #22c55e; border: 1px solid rgba(34, 197, 94, 0.3); }
        .level-4 { background: rgba(59, 130, 246, 0.15); color: #3b82f6; border: 1px solid rgba(59, 130, 246, 0.3); }
        .level-5 { background: rgba(245, 158, 11, 0.15); color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.3); }
        .level-6 { background: rgba(249, 115, 22, 0.15); color: #f97316; border: 1px solid rgba(249, 115, 22, 0.3); }
        .level-7 { background: rgba(239, 68, 68, 0.15); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.3); }

        .rule-id-cell {
          white-space: nowrap;
        }

        .rule-id-link {
          color: #3b82f6;
          font-family: monospace;
          font-weight: 500;
          cursor: pointer;
          transition: color 0.2s;
        }

        .rule-id-link:hover {
          color: #60a5fa;
          text-decoration: underline;
        }

        /* Pagination Footer */
        .pagination-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 16px;
          padding-top: 16px;
          border-top: 1px solid #333;
        }

        .rows-per-page-select {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #999;
        }

        .rows-select {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid #444;
          color: #fff;
          padding: 5px 8px;
          border-radius: 4px;
          cursor: pointer;
          outline: none;
        }

        .pagination-controls {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .page-nav-btn {
          background: transparent;
          border: 1px solid #444;
          color: #999;
          padding: 6px 10px;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          transition: all 0.2s;
        }

        .page-nav-btn:not(:disabled):hover {
          border-color: #dc2626;
          color: #dc2626;
        }

        .page-nav-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .current-page {
          padding: 6px 12px;
          background: rgba(220, 38, 38, 0.15);
          border: 1px solid #dc2626;
          color: #dc2626;
          border-radius: 4px;
          font-weight: 600;
          font-size: 13px;
        }

        .page-num-btn {
          padding: 6px 10px;
          background: transparent;
          border: 1px solid #444;
          color: #ccc;
          border-radius: 4px;
          cursor: pointer;
          font-size: 13px;
          transition: all 0.2s;
        }

        .page-num-btn:hover {
          border-color: #dc2626;
          color: #dc2626;
        }

        .dots {
          color: #666;
          padding: 0 4px;
        }

        /* Responsive */
        @media (max-width: 1200px) {
          .charts-grid,
          .charts-grid.second-row {
            grid-template-columns: 1fr;
          }
          
          .chart-card.large-chart {
            grid-column: span 1;
          }
        }

        @media (max-width: 768px) {
          .security-events-page {
            padding: 16px;
          }
          
          .stats-cards-row {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .filter-bar-events {
            flex-direction: column;
          }
          
          .filter-left-group,
          .filter-right-group {
            width: 100%;
            flex-wrap: wrap;
          }
          
          .filter-input,
          .search-input {
            width: 100%;
            flex: 1;
          }
          
          .tab-navigation {
            flex-wrap: wrap;
          }
          
          .tab-actions-right {
            width: 100%;
            margin-top: 8px;
            justify-content: flex-start;
          }
        }
      `}</style>
    </div>
  );
}