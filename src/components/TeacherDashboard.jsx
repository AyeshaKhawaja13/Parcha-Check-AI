import React from 'react';
import {
  FileCheck2,
  TrendingUp,
  AlertCircle,
  BookOpenCheck,
  UploadCloud,
  ArrowRight,
} from 'lucide-react';
import {
  DASHBOARD_KPIS,
  SCORE_DISTRIBUTION,
  SUBJECT_MASTERY,
  RECENT_PAPERS,
} from '../data/mockData';

const KPI_ICONS = {
  papers: { Icon: FileCheck2, bg: '#eff6ff', color: '#1e3a8a' },
  average: { Icon: TrendingUp, bg: '#f5f3ff', color: '#7c3aed' },
  gaps: { Icon: AlertCircle, bg: '#fffbeb', color: '#b45309' },
  lessons: { Icon: BookOpenCheck, bg: '#ecfdf5', color: '#047857' },
};

export default function TeacherDashboard({ onNavigate }) {
  return (
    <div>
      {/* Welcome Banner */}
      <div
        className="card"
        style={{
          marginBottom: 22,
          background: 'linear-gradient(135deg, #ffffff 0%, #f5f3ff 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <span className="badge badge-purple" style={{ marginBottom: 8 }}>
            Academic Term 2026 • Grade 9-A & 10-B
          </span>
          <h2 style={{ fontSize: 20, fontWeight: 800 }}>
            Welcome back, Ms. Sadia
          </h2>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
            From Handwritten Papers to Personalized Learning — review recent class performance or upload a new paper batch.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onNavigate('upload')}
        >
          <UploadCloud size={16} />
          Upload Student Paper
        </button>
      </div>

      {/* KPI Strip */}
      <div className="kpi-grid">
        {DASHBOARD_KPIS.map((kpi) => {
          const { Icon, bg, color } = KPI_ICONS[kpi.id];
          return (
            <div key={kpi.id} className="kpi-card">
              <div className="kpi-top">
                <span className="kpi-label">{kpi.label}</span>
                <div className="kpi-icon" style={{ background: bg, color }}>
                  <Icon size={18} />
                </div>
              </div>
              <div className="kpi-value">{kpi.value}</div>
              <div className="kpi-trend">{kpi.trend}</div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid-2" style={{ marginBottom: 22 }}>
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Score Distribution</h3>
              <p className="card-desc">Student counts across percentage bands</p>
            </div>
            <span className="badge badge-navy">148 Papers</span>
          </div>

          <div className="bar-chart" role="img" aria-label="Score distribution bar chart">
            {SCORE_DISTRIBUTION.map((item) => (
              <div key={item.range} className="bar-col">
                <span className="bar-value">{item.count}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ height: `${item.pct}%` }} />
                </div>
                <span className="bar-label">{item.range}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Topic Mastery Overview</h3>
              <p className="card-desc">Average concept understanding by unit</p>
            </div>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => onNavigate('mastery')}
            >
              Open Map <ArrowRight size={14} />
            </button>
          </div>

          <div className="progress-list">
            {SUBJECT_MASTERY.map((item) => (
              <div key={item.topic}>
                <div className="progress-item-head">
                  <span style={{ fontWeight: 600, color: 'var(--navy-950)' }}>
                    {item.topic}
                  </span>
                  <span style={{ fontWeight: 700, color: item.color }}>
                    {item.mastery}%
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${item.mastery}%`, background: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Submissions */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Recent Paper Submissions</h3>
            <p className="card-desc">Click any paper to inspect question-level analysis</p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate('analysis')}
          >
            View All Analysis
          </button>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Class</th>
                <th>Subject & Unit</th>
                <th>Score</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_PAPERS.map((paper) => (
                <tr key={paper.id}>
                  <td style={{ fontWeight: 600 }}>{paper.student}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{paper.grade}</td>
                  <td>{paper.subject}</td>
                  <td>
                    <strong>{paper.score}</strong>{' '}
                    <span style={{ color: 'var(--text-muted)' }}>({paper.pct})</span>
                  </td>
                  <td>
                    <span className={`badge badge-${paper.tone}`}>{paper.status}</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => onNavigate('analysis')}
                    >
                      Inspect <ArrowRight size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
