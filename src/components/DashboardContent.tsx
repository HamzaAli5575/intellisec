'use client';

import { useState } from 'react';
import Icon from './Icon';

interface ModuleCard {
  icon: string;
  title: string;
  description: string;
}

interface ModuleSection {
  title: string;
  cards: ModuleCard[];
}

interface DashboardContentProps {
  onNavigateToSecurityEvents?: () => void;
  onNavigateToIntegrityMonitoring?: () => void;
  onNavigateToAgents?: () => void;
}

export default function DashboardContent({ 
  onNavigateToSecurityEvents,
  onNavigateToIntegrityMonitoring,
  onNavigateToAgents
}: DashboardContentProps) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // EXACT STRUCTURE AS REQUESTED:
  const sections: ModuleSection[] = [
    {
      title: 'SECURITY INFORMATION MANAGEMENT',
      cards: [
        {
          icon: 'mdi:monitor-dashboard',           // Monitor with grid lines — matches Wazuh "Security events" icon
          title: 'Security Events',
          description: 'Browse through your security alerts, identifying issues and threats in your environment.'
        },
        {
          icon: 'mdi:file-document-outline',        // Plain document page — matches Wazuh "Integrity monitoring" icon
          title: 'Integrity Monitoring',
          description: 'Alerts related to file changes, including permissions, content, ownership and attributes.'
        }
      ]
    },
    {
      title: 'AUDITING AND POLICY MONITORING',
      cards: [
        {
          icon: 'mdi:tune-variant',                 // Two vertical sliders — matches Wazuh "Policy monitoring" icon
          title: 'Policy Monitoring',
          description: 'Verify that your systems are configured according to your security policies baseline.'
        },
        {
          icon: 'mdi:heart-pulse',                  // ECG/heartbeat line — matches Wazuh "System auditing" icon
          title: 'System Auditing',
          description: 'Audit users behavior, monitoring command execution and alerting on access to critical files.'
        },
        {
          icon: 'mdi:shield-sync-outline',          // Shield with circular arrows — matches Wazuh "Security config assessment" icon
          title: 'Security Configuration Assessment',
          description: 'Scan your assets as part of a configuration assessment audit.'
        }
      ]
    },
    {
      title: 'THREAT DETECTION AND RESPONSE',
      cards: [
        {
          icon: 'mdi:shield-alert-outline',         // Shield with exclamation/bolt — matches Wazuh "Vulnerabilities" icon
          title: 'Vulnerabilities',
          description: 'Discover what applications in your environment are affected by well-known vulnerabilities.'
        },
        {
          icon: 'mdi:view-grid-outline',            // 2×2 grid of squares — matches Wazuh "MITRE ATT&CK" icon
          title: 'MITRE ATT&CK',
          description: 'Security events from the knowledge base of adversary tactics and techniques based on real-world observations.'
        }
      ]
    },
    {
      title: 'REGULATORY COMPLIANCE',
      cards: [
        {
          icon: 'mdi:reorder-horizontal',           // Three horizontal parallel lines (card-like) — matches Wazuh "PCI DSS" icon
          title: 'PCI DSS',
          description: 'Global security standard for entities that process, store or transmit payment cardholder data.'
        },
        {
          icon: 'mdi:file-document-multiple-outline', // Stacked document pages — matches Wazuh "NIST 800-53" icon
          title: 'NIST 800-53',
          description: 'National Institute of Standards and Technology Special Publication 800-53 (NIST 800-53) sets guidelines for federal information systems.'
        },
        {
          icon: 'mdi:monitor',              // Monitor/screen — matches Wazuh "TSC" icon
          title: 'TSC',
          description: 'Trust Services Criteria for Security, Availability, Processing Integrity, Confidentiality, and Privacy.'
        },
        {
          icon: 'mdi:grid',                         // Grid/table cells — matches Wazuh "GDPR" icon
          title: 'GDPR',
          description: 'General Data Protection Regulation (GDPR) sets guidelines for processing of personal data.'
        },
        {
          icon: 'mdi:fingerprint',                  // Fingerprint — matches Wazuh "HIPAA" icon
          title: 'HIPAA',
          description: 'Health Insurance Portability and Accountability Act of 1996 (HIPAA) provides data privacy and security provisions for safeguarding medical information.'
        }
      ]
    }
  ];

  return (
    <div className="dashboard-content-wrapper">
      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-label">Total agents</span>
          <span className="stat-value">3</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Active agents</span>
          <span className="stat-value active">1</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Disconnected agents</span>
          <span className="stat-value disconnected">2</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Pending agents</span>
          <span className="stat-value pending">0</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Never connected agents</span>
          <span className="stat-value never-connected">0</span>
        </div>
      </div>

      {/* Module Sections - All with proper spacing */}
      <div className="modules-container">
        {sections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="module-section">
            <h2 className="section-title">{section.title}</h2>
            <div className={`cards-grid ${section.cards.length > 2 ? 'grid-large' : ''}`}>
              {section.cards.map((card, cardIndex) => (
                <div
                  key={cardIndex}
                  className={`module-card ${hoveredCard === `${sectionIndex}-${cardIndex}` ? 'hovered' : ''} ${
                    (card.title === 'Security Events' || card.title === 'Integrity Monitoring' || card.title === 'Vulnerabilities' || card.title === 'MITRE ATT&CK') ? 'clickable-module-card' : ''
                  }`}
                  onMouseEnter={() => setHoveredCard(`${sectionIndex}-${cardIndex}`)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => {
                    if (card.title === 'Security Events' && onNavigateToSecurityEvents) {
                      onNavigateToSecurityEvents();
                    } else if (card.title === 'Integrity Monitoring' && onNavigateToIntegrityMonitoring) {
                      onNavigateToIntegrityMonitoring();
                    } else if (card.title === 'Vulnerabilities' && onNavigateToSecurityEvents) {
                      onNavigateToSecurityEvents();
                    } else if (card.title === 'MITRE ATT&CK' && onNavigateToSecurityEvents) {
                      onNavigateToSecurityEvents();
                    } else if (card.title === 'Agents' && onNavigateToAgents) {
                      onNavigateToAgents();
                    }
                  }}
                >
                  <div className="card-icon-wrapper">
                    <Icon icon={card.icon} width={32} height={32} className="card-icon" />
                  </div>
                  <h3 className="card-title">
                    {card.title}
                    {(card.title === 'Security Events' || card.title === 'Integrity Monitoring') && (
                      <span className="card-arrow-icon">
                        <Icon icon="mdi:arrow-right" width={16} height={16} />
                      </span>
                    )}
                  </h3>
                  <p className="card-description">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Extra spacing at bottom to ensure scrolling is possible */}
      <div className="bottom-spacer"></div>

      {/* Background Effects */}
      <div className="dashboard-effects">
        <div className="scan-line-dashboard" />
        <div className="grid-overlay-dashboard" />
      </div>

      {/* Styles for Clickable Module Cards */}
      <style jsx>{`
        .clickable-module-card {
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
        }

        .clickable-module-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(220, 38, 38, 0.4);
          border-color: rgba(220, 38, 38, 0.6) !important;
        }

        .clickable-module-card .card-title {
          display: flex;
          align-items: center;
        }

        .card-arrow-icon {
          margin-left: 8px;
          opacity: 0.6;
          display: inline-flex;
          align-items: center;
          transition: opacity 0.2s ease;
        }

        .clickable-module-card:hover .card-arrow-icon {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}