'use client';

import { useState } from 'react';
import { Icon } from '@iconify/react';

/* ── Mock Data (FAKE - No Real User Info) ─────────────── */
const AGENTS_DATA = [
  {
    id: '001',
    name: 'Agent-ABC',
    ip: '10.0.45.128',
    group: 'default',
    os: 'Windows 11 Pro 23H2',
    osIcon: 'mdi:microsoft-windows',
    clusterNode: 'node-01',
    version: 'v4.8.2',
    status: 'active' as const,
  },
  {
    id: '002',
    name: 'Agent-123',
    ip: '172.16.23.56',
    group: 'default',
    os: 'Ubuntu Server 22.04 LTS',
    osIcon: 'mdi:ubuntu',
    clusterNode: 'node-02',
    version: 'v4.8.2',
    status: 'active' as const,
  },
  {
    id: '003',
    name: 'Agent-XYZ',
    ip: '192.168.1.105',
    group: 'web-servers',
    os: 'CentOS Stream 9',
    osIcon: 'mdi:linux',
    clusterNode: 'node-03',
    version: 'v4.8.2',
    status: 'disconnected' as const,
  },
  {
    id: '004',
    name: 'Agent-Test',
    ip: '10.10.30.77',
    group: 'database',
    os: 'Red Hat Enterprise Linux 9',
    osIcon: 'mdi:linux',
    clusterNode: 'node-04',
    version: 'v4.8.2',
    status: 'active' as const,
  },
  {
    id: '005',
    name: 'Agent-Demo',
    ip: '192.168.50.201',
    group: 'default',
    os: 'macOS Sonoma 14.3',
    osIcon: 'mdi:apple',
    clusterNode: 'node-05',
    version: 'v4.8.2',
    status: 'pending' as const,
  },
];

interface AgentsPageProps {
  onBack?: () => void;
}

export default function AgentsPage({ onBack }: AgentsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterText, setFilterText] = useState('id!=000 and');

  // Calculate statistics
  const totalAgents = AGENTS_DATA.length;
  const activeCount = AGENTS_DATA.filter(a => a.status === 'active').length;
  const disconnectedCount = AGENTS_DATA.filter(a => a.status === 'disconnected').length;
  const pendingCount = AGENTS_DATA.filter(a => a.status === 'pending').length;
  const neverConnected = 0;
  const coveragePercent = ((activeCount / totalAgents) * 100).toFixed(2);
  
  const lastRegistered = AGENTS_DATA[AGENTS_DATA.length - 1]?.name || 'N/A';
  const mostActive = AGENTS_DATA.find(a => a.status === 'active')?.name || 'N/A';

  return (
    <div className="agents-page">
      {/* Page Header */}
      <div className="agents-header">
        <div className="agents-header-left">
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
          <h1 className="agents-title">
            <Icon icon="mdi:access-point" width={28} height={28} className="agents-icon" />
            Agents
          </h1>
        </div>
      </div>

      {/* Top Stats Grid */}
      <div className="agents-stats-grid">
        
        {/* STATUS - Donut Chart */}
        <div className="stat-card">
          <div className="stat-card-header">STATUS</div>
          <div className="donut-chart-container">
            <svg viewBox="0 0 120 120" className="donut-svg">
              {/* Background circle */}
              <circle cx="60" cy="60" r="50" fill="none" stroke="#2a2a2a" strokeWidth="12" />
              
              {/* Active segment (green/teal) */}
              <circle 
                cx="60" cy="60" r="50" 
                fill="none" 
                stroke="#14b8a6" 
                strokeWidth="12"
                strokeDasharray={`${(activeCount / totalAgents) * 314} 314`}
                strokeDashoffset="0"
                transform="rotate(-90 60 60)"
                className="donut-segment active-segment"
              />
              
              {/* Disconnected segment (red) */}
              <circle 
                cx="60" cy="60" r="50" 
                fill="none" 
                stroke="#dc2626" 
                strokeWidth="12"
                strokeDasharray={`${(disconnectedCount / totalAgents) * 314} 314`}
                strokeDashoffset={`-${(activeCount / totalAgents) * 314}`}
                transform="rotate(-90 60 60)"
                className="donut-segment disconnected-segment"
              />

              {/* Pending segment (yellow) */}
              {(pendingCount > 0) && (
                <circle 
                  cx="60" cy="60" r="50" 
                  fill="none" 
                  stroke="#eab308" 
                  strokeWidth="12"
                  strokeDasharray={`${(pendingCount / totalAgents) * 314} 314`}
                  strokeDashoffset={`-${((activeCount + disconnectedCount) / totalAgents) * 314}`}
                  transform="rotate(-90 60 60)"
                  className="donut-segment pending-segment"
                />
              )}
            </svg>
            <div className="donut-legend">
              <div className="legend-item">
                <span className="legend-dot legend-active"></span>
                <span>Active ({activeCount})</span>
              </div>
              <div className="legend-item">
                <span className="legend-dot legend-disconnected"></span>
                <span>Disconnected ({disconnectedCount})</span>
              </div>
              <div className="legend-item">
                <span className="legend-dot legend-pending"></span>
                <span>Pending ({pendingCount})</span>
              </div>
              <div className="legend-item">
                <span className="legend-dot legend-never"></span>
                <span>Never connected ({neverConnected})</span>
              </div>
            </div>
          </div>
        </div>

        {/* DETAILS - Statistics */}
        <div className="stat-card">
          <div className="stat-card-header">DETAILS</div>
          <div className="details-grid">
            <div className="detail-item">
              <div className="detail-label">Active</div>
              <div className="detail-value detail-active">{activeCount}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Disconnected</div>
              <div className="detail-value detail-disconnected">{disconnectedCount}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Pending</div>
              <div className="detail-value detail-pending">{pendingCount}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Never connected</div>
              <div className="detail-value detail-never">{neverConnected}</div>
            </div>
            <div className="detail-item detail-full-width">
              <div className="detail-label">Agents coverage</div>
              <div className="detail-value detail-coverage">{coveragePercent}%</div>
            </div>
            <div className="detail-item detail-full-width">
              <div className="detail-label">Last registered agent</div>
              <div className="detail-value detail-link">{lastRegistered}</div>
            </div>
            <div className="detail-item detail-full-width">
              <div className="detail-label">Most active agent</div>
              <div className="detail-value detail-link">{mostActive}</div>
            </div>
          </div>
        </div>

        {/* EVOLUTION - Timeline Chart */}
        <div className="stat-card">
          <div className="stat-card-header">
            EVOLUTION
            <select className="evolution-select">
              <option>Last 24 hours</option>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="evolution-chart">
            <svg viewBox="0 0 400 150" className="chart-svg">
              {/* Grid lines */}
              {[0, 1, 2, 3].map(i => (
                <line 
                  key={i} 
                  x1="40" y1={30 + i * 30} 
                  x2="380" y2={30 + i * 30} 
                  stroke="#333" 
                  strokeWidth="0.5" 
                />
              ))}
              
              {/* Y-axis labels */}
              <text x="35" y="35" fontSize="9" fill="#888" textAnchor="end">5</text>
              <text x="35" y="65" fontSize="9" fill="#888" textAnchor="end">4</text>
              <text x="35" y="95" fontSize="9" fill="#888" textAnchor="end">3</text>
              <text x="35" y="125" fontSize="9" fill="#888" textAnchor="end">2</text>
              <text x="35" y="145" fontSize="9" fill="#888" textAnchor="end">1</text>
              
              {/* X-axis labels */}
              <text x="60" y="148" fontSize="8" fill="#888" textAnchor="middle">12:00</text>
              <text x="130" y="148" fontSize="8" fill="#888" textAnchor="middle">15:00</text>
              <text x="200" y="148" fontSize="8" fill="#888" textAnchor="middle">18:00</text>
              <text x="270" y="148" fontSize="8" fill="#888" textAnchor="middle">21:00</text>
              <text x="340" y="148" fontSize="8" fill="#888" textAnchor="middle">00:00</text>
              
              {/* Active line (teal) */}
              <polyline
                points="60,95 90,95 120,95 150,50 180,70 210,95 240,95 270,95 300,95 330,95 360,95"
                fill="none"
                stroke="#14b8a6"
                strokeWidth="2"
                className="chart-line active-line"
              />
              
              {/* Disconnected line (red) */}
              <polyline
                points="60,120 90,120 120,120 150,100 180,120 210,120 240,120 270,120 300,120 330,120 360,120"
                fill="none"
                stroke="#dc2626"
                strokeWidth="2"
                className="chart-line disconnected-line"
              />
            </svg>
            
            {/* Legend */}
            <div className="chart-legend">
              <div className="chart-legend-item">
                <span className="chart-dot chart-disconnected"></span>
                <span>disconnected</span>
              </div>
              <div className="chart-legend-item">
                <span className="chart-dot chart-active"></span>
                <span>active</span>
              </div>
            </div>
            
            <div className="chart-xlabel">timestamp per 10 minutes</div>
          </div>
        </div>
      </div>

      {/* Agents Table Section */}
      <div className="agents-table-section">
        <div className="table-header">
          <h2 className="table-title">Agents ({totalAgents})</h2>
          
          <div className="table-actions">
            <button className="action-btn action-primary">
              <Icon icon="mdi:plus-circle-outline" width={16} height={16} />
              Deploy new agent
            </button>
            <button className="action-btn">
              <Icon icon="mdi:refresh" width={16} height={16} />
              Refresh
            </button>
            <button className="action-btn">
              <Icon icon="mdi:download-outline" width={16} height={16} />
              Export formatted
            </button>
            <button className="action-btn icon-only">
              <Icon icon="mdi:cog-outline" width={16} height={16} />
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="filter-bar">
          <div className="filter-left">
            <button className="filter-icon-btn">
              <Icon icon="mdi:filter-variant" width={18} height={18} />
            </button>
            <input 
              type="text" 
              className="filter-input"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="id!=000 and"
            />
            <input 
              type="text" 
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search"
            />
          </div>
          
          <div className="filter-right">
            <button className="wql-btn">WQL</button>
            <button className="refresh-btn">
              <Icon icon="mdi:refresh" width={16} height={16} />
              Refresh
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="table-container">
          <table className="agents-table">
            <thead>
              <tr>
                <th className="sortable">
                  ID
                  <Icon icon="mdi:arrow-up" width={14} height={14} className="sort-icon" />
                </th>
                <th>Name</th>
                <th>IP address</th>
                <th>Group(s)</th>
                <th>Operating system</th>
                <th>Cluster node</th>
                <th>Version</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {AGENTS_DATA.map(agent => (
                <tr key={agent.id} className="agent-row">
                  <td className="agent-id">{agent.id}</td>
                  <td className="agent-name">{agent.name}</td>
                  <td>{agent.ip}</td>
                  <td><span className="group-badge">{agent.group}</span></td>
                  <td className="os-cell">
                    <Icon icon={agent.osIcon} width={16} height={16} className="os-icon" />
                    {agent.os}
                  </td>
                  <td>{agent.clusterNode}</td>
                  <td>{agent.version}</td>
                  <td>
                    <span className={`status-badge ${agent.status}`}>
                      <span className={`status-dot ${agent.status}`}></span>
                      {agent.status}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <button className="icon-action-btn" title="View details">
                      <Icon icon="mdi:eye-outline" width={16} height={16} />
                    </button>
                    <button className="icon-action-btn" title="More actions">
                      <Icon icon="mdi:dots-vertical" width={16} height={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pagination-bar">
          <div className="rows-per-page">
            Rows per page:
            <select className="rows-select">
              <option>10</option>
              <option>25</option>
              <option>50</option>
              <option>100</option>
            </select>
          </div>
          
          <div className="pagination-controls">
            <button className="page-btn" disabled>
              <Icon icon="mdi:chevron-left" width={18} height={18} />
            </button>
            <span className="page-number">1</span>
            <button className="page-btn" disabled>
              <Icon icon="mdi:chevron-right" width={18} height={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Styles for Agents Page */}
      <style jsx global>{`
        .agents-page {
          padding: 24px;
          color: #ffffff;
          min-height: calc(100vh - 200px);
        }

        .agents-header {
          margin-bottom: 24px;
        }

        .agents-header-left {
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

        .agents-title {
          font-size: 28px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 0;
        }

        .agents-icon {
          color: #dc2626;
        }

        /* Stats Grid */
        .agents-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 20px;
          margin-bottom: 24px;
        }

        .stat-card {
          background: linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%);
          border: 1px solid rgba(220, 38, 38, 0.2);
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(220, 38, 38, 0.2);
        }

        .stat-card-header {
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 1px;
          color: #999;
          margin-bottom: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        /* Donut Chart */
        .donut-chart-container {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .donut-svg {
          width: 140px;
          height: 140px;
          filter: drop-shadow(0 0 10px rgba(20, 184, 166, 0.3));
        }

        .donut-segment {
          transition: stroke-dasharray 0.6s ease;
        }

        .donut-legend {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
        }

        .legend-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }

        .legend-active { background: #14b8a6; }
        .legend-disconnected { background: #dc2626; }
        .legend-pending { background: #eab308; }
        .legend-never { background: #6b7280; }

        /* Details Grid */
        .details-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        .detail-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .detail-full-width {
          grid-column: span 2;
        }

        .detail-label {
          font-size: 11px;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .detail-value {
          font-size: 20px;
          font-weight: 600;
        }

        .detail-active { color: #14b8a6; }
        .detail-disconnected { color: #dc2626; }
        .detail-pending { color: #eab308; }
        .detail-never { color: #6b7280; }
        .detail-coverage { color: #14b8a6; font-size: 24px; }
        .detail-link { color: #3b82f6; cursor: pointer; transition: color 0.2s; }
        .detail-link:hover { color: #60a5fa; text-decoration: underline; }

        /* Evolution Chart */
        .evolution-select {
          background: transparent;
          border: 1px solid #444;
          color: #fff;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 11px;
          cursor: pointer;
        }

        .evolution-chart {
          position: relative;
        }

        .chart-svg {
          width: 100%;
          height: auto;
        }

        .chart-line {
          filter: drop-shadow(0 0 4px currentColor);
        }

        .active-line { color: #14b8a6; }
        .disconnected-line { color: #dc2626; }

        .chart-legend {
          display: flex;
          justify-content: flex-end;
          gap: 16px;
          margin-top: 8px;
          font-size: 11px;
        }

        .chart-legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .chart-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .chart-active { background: #14b8a6; }
        .chart-disconnected { background: #dc2626; }

        .chart-xlabel {
          text-align: right;
          font-size: 10px;
          color: #666;
          margin-top: 4px;
        }

        /* Table Section */
        .agents-table-section {
          background: linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%);
          border: 1px solid rgba(220, 38, 38, 0.2);
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        }

        .table-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .table-title {
          font-size: 18px;
          font-weight: 600;
          margin: 0;
        }

        .table-actions {
          display: flex;
          gap: 10px;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          background: transparent;
          border: 1px solid #444;
          color: #ccc;
          border-radius: 6px;
          cursor: pointer;
          font-size: 13px;
          transition: all 0.2s ease;
        }

        .action-btn:hover {
          background: rgba(220, 38, 38, 0.1);
          border-color: #dc2626;
          color: #fff;
        }

        .action-primary {
          background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
          border-color: #dc2626;
          color: #fff;
          font-weight: 500;
        }

        .action-primary:hover {
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(220, 38, 38, 0.4);
        }

        .icon-only {
          padding: 8px 10px;
        }

        /* Filter Bar */
        .filter-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
          padding: 12px;
          background: rgba(0, 0, 0, 0.3);
          border-radius: 8px;
          border: 1px solid #333;
        }

        .filter-left {
          display: flex;
          align-items: center;
          gap: 10px;
          flex: 1;
        }

        .filter-icon-btn {
          background: transparent;
          border: 1px solid #444;
          color: #999;
          padding: 6px 10px;
          border-radius: 6px;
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
          border-radius: 6px;
          font-size: 13px;
          outline: none;
          transition: all 0.2s;
        }

        .filter-input:focus,
        .search-input:focus {
          border-color: #dc2626;
          box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
        }

        .filter-input { width: 200px; }
        .search-input { flex: 1; max-width: 300px; }

        .filter-right {
          display: flex;
          gap: 10px;
        }

        .wql-btn {
          background: transparent;
          border: 1px solid #444;
          color: #3b82f6;
          padding: 8px 16px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 500;
          font-size: 13px;
          transition: all 0.2s;
        }

        .wql-btn:hover {
          background: rgba(59, 130, 246, 0.1);
          border-color: #3b82f6;
        }

        .refresh-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          background: #3b82f6;
          border: none;
          color: #fff;
          border-radius: 6px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 500;
          transition: all 0.2s;
        }

        .refresh-btn:hover {
          background: #2563eb;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
        }

        /* Table */
        .table-container {
          overflow-x: auto;
          border-radius: 8px;
          border: 1px solid #333;
        }

        .agents-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
        }

        .agents-table thead {
          background: rgba(0, 0, 0, 0.4);
        }

        .agents-table th {
          padding: 12px;
          text-align: left;
          font-weight: 600;
          color: #999;
          border-bottom: 2px solid #333;
          white-space: nowrap;
        }

        .sortable {
          cursor: pointer;
          user-select: none;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .sort-icon {
          opacity: 0.5;
          transition: opacity 0.2s;
        }

        .sortable:hover .sort-icon {
          opacity: 1;
          color: #dc2626;
        }

        .agents-table tbody tr {
          border-bottom: 1px solid #222;
          transition: background 0.2s;
        }

        .agent-row:hover {
          background: rgba(220, 38, 38, 0.05);
        }

        .agents-table td {
          padding: 14px 12px;
          color: #ddd;
        }

        .agent-id {
          font-family: monospace;
          font-weight: 600;
          color: #14b8a6;
        }

        .agent-name {
          font-weight: 600;
          color: #fff;
        }

        .group-badge {
          display: inline-block;
          padding: 4px 10px;
          background: rgba(59, 130, 246, 0.15);
          border: 1px solid rgba(59, 130, 246, 0.3);
          color: #3b82f6;
          border-radius: 4px;
          font-size: 12px;
          font-family: monospace;
        }

        .os-cell {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .os-icon {
          color: #666;
        }

        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;
          text-transform: capitalize;
        }

        .status-badge.active {
          background: rgba(20, 184, 166, 0.15);
          color: #14b8a6;
          border: 1px solid rgba(20, 184, 166, 0.3);
        }

        .status-badge.disconnected {
          background: rgba(220, 38, 38, 0.15);
          color: #dc2626;
          border: 1px solid rgba(220, 38, 38, 0.3);
        }

        .status-badge.pending {
          background: rgba(234, 179, 8, 0.15);
          color: #eab308;
          border: 1px solid rgba(234, 179, 8, 0.3);
        }

        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        .status-dot.active {
          background: #14b8a6;
          box-shadow: 0 0 8px #14b8a6;
        }

        .status-dot.disconnected {
          background: #dc2626;
          animation: none;
        }

        .status-dot.pending {
          background: #eab308;
          animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .actions-cell {
          display: flex;
          gap: 8px;
        }

        .icon-action-btn {
          background: transparent;
          border: 1px solid #444;
          color: #999;
          padding: 6px 8px;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }

        .icon-action-btn:hover {
          border-color: #dc2626;
          color: #dc2626;
          background: rgba(220, 38, 38, 0.1);
        }

        /* Pagination */
        .pagination-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 16px;
          padding-top: 16px;
          border-top: 1px solid #333;
        }

        .rows-per-page {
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
          padding: 4px 8px;
          border-radius: 4px;
          cursor: pointer;
          outline: none;
        }

        .pagination-controls {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .page-btn {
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

        .page-btn:not(:disabled):hover {
          border-color: #dc2626;
          color: #dc2626;
        }

        .page-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .page-number {
          padding: 6px 12px;
          background: rgba(220, 38, 38, 0.15);
          border: 1px solid #dc2626;
          color: #dc2626;
          border-radius: 4px;
          font-weight: 600;
          font-size: 13px;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .agents-stats-grid {
            grid-template-columns: 1fr;
          }
          
          .details-grid {
            grid-template-columns: 1fr;
          }
          
          .detail-full-width {
            grid-column: span 1;
          }
        }

        @media (max-width: 768px) {
          .agents-page {
            padding: 16px;
          }
          
          .table-header {
            flex-direction: column;
            gap: 12px;
            align-items: flex-start;
          }
          
          .filter-bar {
            flex-direction: column;
          }
          
          .filter-left,
          .filter-right {
            width: 100%;
          }
          
          .filter-input,
          .search-input {
            width: 100%;
            max-width: none;
          }
        }
      `}</style>
    </div>
  );
}