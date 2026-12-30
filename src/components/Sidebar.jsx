import React from 'react';
import {
  LayoutDashboard,
  UploadCloud,
  ScanSearch,
  Network,
  BookOpenText,
  Sparkles,
  X,
} from 'lucide-react';

export const NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Teacher Dashboard',
    shortLabel: 'Dashboard',
    icon: LayoutDashboard,
    subtitle: 'Class overview, score trends & recent papers',
  },
  {
    id: 'upload',
    label: 'Upload Student Paper',
    shortLabel: 'Upload',
    icon: UploadCloud,
    subtitle: 'Scan or upload handwritten exam sheets',
  },
  {
    id: 'analysis',
    label: 'AI Paper Analysis',
    shortLabel: 'Analysis',
    icon: ScanSearch,
    subtitle: 'Question-by-question marking & feedback',
    badge: '4 Qs',
  },
  {
    id: 'mastery',
    label: 'Concept Mastery Map',
    shortLabel: 'Mastery',
    icon: Network,
    subtitle: 'Curriculum concepts & learning gaps',
  },
  {
    id: 'lessons',
    label: 'Personalized Lessons',
    shortLabel: 'Lessons',
    icon: BookOpenText,
    subtitle: 'Bilingual Urdu & English study guides',
    badge: 'UR / EN',
  },
];

export default function Sidebar({ activeSection, onSelectSection, isOpen, onClose }) {
  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Main Navigation">
        <div className="sidebar-brand">
          <div className="brand-lockup">
            <div className="brand-icon" aria-hidden="true">
              <Sparkles size={20} />
            </div>
            <div>
              <div className="brand-name">Parcha Check AI</div>
              <div className="brand-tagline">
                From Handwritten Papers to Personalized Learning.
              </div>
            </div>
          </div>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Workspace</div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => {
                  onSelectSection(item.id);
                  onClose();
                }}
              >
                <Icon size={18} className="nav-icon" />
                <span>{item.label}</span>
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="teacher-card">
            <div className="teacher-avatar">MS</div>
            <div>
              <div className="teacher-name">Ms. Sadia Raza</div>
              <div className="teacher-role">Grade 9 & 10 • STEM Faculty</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
