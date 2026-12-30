import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpenText,
  ArrowRight,
  Network,
  UploadCloud,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Eye,
  UserCheck,
} from 'lucide-react';

const CATEGORY_FILTERS = ['All', 'Strong', 'Developing', 'Needs Improvement'];

const CATEGORY_META = {
  Strong: { tone: 'emerald', barColor: '#047857' },
  Developing: { tone: 'purple', barColor: '#7c3aed' },
  'Needs Improvement': { tone: 'rose', barColor: '#be123c' },
  'Pending Review': { tone: 'amber', barColor: '#b45309' },
};

function computeQuestionRatio(q, hasAnswerKey) {
  if (q.needsTeacherReview || q.status === 'Needs Teacher Review') {
    return null;
  }
  if (
    hasAnswerKey &&
    typeof q.marksAwarded === 'number' &&
    typeof q.maxMarks === 'number' &&
    q.maxMarks > 0
  ) {
    return Math.max(0, Math.min(1, q.marksAwarded / q.maxMarks));
  }
  if (q.status === 'Correct') return 1;
  if (q.status === 'Partially Correct') return 0.5;
  if (q.status === 'Incorrect') return 0;
  return null;
}

function categorizeMastery(pct) {
  if (pct === null) return 'Pending Review';
  if (pct >= 80) return 'Strong';
  if (pct >= 50) return 'Developing';
  return 'Needs Improvement';
}

function buildStudentMastery(paper) {
  const { metadata, analysis } = paper;
  const questions = analysis?.questions || [];
  const hasAnswerKey = Boolean(analysis?.hasAnswerKey);

  const grouped = new Map();
  let totalRatio = 0;
  let totalEvaluated = 0;

  for (const q of questions) {
    const conceptName = (q.concept || 'General').trim();
    if (!grouped.has(conceptName)) {
      grouped.set(conceptName, {
        name: conceptName,
        questions: [],
        ratios: [],
        flaggedCount: 0,
      });
    }
    const entry = grouped.get(conceptName);
    entry.questions.push(q);

    const ratio = computeQuestionRatio(q, hasAnswerKey);
    if (ratio === null) {
      entry.flaggedCount += 1;
    } else {
      entry.ratios.push(ratio);
      totalRatio += ratio;
      totalEvaluated += 1;
    }
  }

  const concepts = Array.from(grouped.values()).map((entry) => {
    const mastery =
      entry.ratios.length > 0
        ? Math.round(
            (entry.ratios.reduce((sum, r) => sum + r, 0) / entry.ratios.length) * 100
          )
        : null;
    const category = categorizeMastery(mastery);
    const meta = CATEGORY_META[category];

    return {
      id: entry.name,
      title: entry.name,
      subject: metadata.subject,
      mastery,
      category,
      tone: meta.tone,
      barColor: meta.barColor,
      questionCount: entry.questions.length,
      flaggedCount: entry.flaggedCount,
      questions: entry.questions,
      explanations: entry.questions
        .filter((q) => q.status !== 'Correct' && q.explanation)
        .map((q) => `${q.questionNumber}: ${q.explanation}`),
    };
  });

  const overallMastery =
    totalEvaluated > 0 ? Math.round((totalRatio / totalEvaluated) * 100) : null;

  const counts = {
    Strong: concepts.filter((c) => c.category === 'Strong').length,
    Developing: concepts.filter((c) => c.category === 'Developing').length,
    'Needs Improvement': concepts.filter((c) => c.category === 'Needs Improvement').length,
  };

  const weakConcepts = concepts.filter(
    (c) => c.category === 'Needs Improvement' || c.category === 'Developing'
  );

  return {
    overallMastery,
    concepts,
    counts,
    weakConcepts,
    strugglingConcepts: analysis?.strugglingConcepts || [],
  };
}

export default function ConceptMasteryMap({ analyzedPapers = [], onNavigate }) {
  const [selectedPaperId, setSelectedPaperId] = useState(
    analyzedPapers[0]?.id || null
  );
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedConceptId, setSelectedConceptId] = useState(null);

  useEffect(() => {
    if (analyzedPapers.length > 0 && !analyzedPapers.some((p) => p.id === selectedPaperId)) {
      setSelectedPaperId(analyzedPapers[0].id);
    }
  }, [analyzedPapers, selectedPaperId]);

  const activePaper = useMemo(
    () => analyzedPapers.find((p) => p.id === selectedPaperId) || analyzedPapers[0] || null,
    [analyzedPapers, selectedPaperId]
  );

  const masteryReport = useMemo(
    () => (activePaper ? buildStudentMastery(activePaper) : null),
    [activePaper]
  );

  const filteredConcepts = useMemo(() => {
    if (!masteryReport) return [];
    if (categoryFilter === 'All') return masteryReport.concepts;
    return masteryReport.concepts.filter((c) => c.category === categoryFilter);
  }, [masteryReport, categoryFilter]);

  const selectedConcept = useMemo(() => {
    if (!filteredConcepts.length) return null;
    return (
      filteredConcepts.find((c) => c.id === selectedConceptId) || filteredConcepts[0]
    );
  }, [filteredConcepts, selectedConceptId]);

  // Empty State when no paper has been analyzed yet
  if (!activePaper || !masteryReport) {
    return (
      <div
        className="card"
        style={{
          textAlign: 'center',
          padding: '48px 24px',
          maxWidth: 620,
          margin: '24px auto',
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: 'var(--navy-50)',
            color: 'var(--navy-800)',
            display: 'grid',
            placeItems: 'center',
            margin: '0 auto 14px',
          }}
        >
          <Network size={26} />
        </div>
        <h2 style={{ fontSize: 19, fontWeight: 800 }}>No Concept Mastery Data Yet</h2>
        <p
          style={{
            fontSize: 13.5,
            color: 'var(--text-secondary)',
            marginTop: 8,
            marginBottom: 20,
            lineHeight: 1.6,
          }}
        >
          Upload and analyze a handwritten student exam paper with Gemini AI to generate an
          individual concept mastery report—categorizing Strong, Developing, and Needs Improvement
          topics from actual results.
        </p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onNavigate('upload')}
        >
          <UploadCloud size={16} />
          Upload Student Paper
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Student Mastery Report Selector & Category Filters */}
      <div
        className="card"
        style={{
          marginBottom: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 14,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="badge badge-navy">
              <UserCheck size={13} /> Individual Student Report
            </span>
            <span className="badge badge-purple">
              {activePaper.metadata.studentClass} • {activePaper.metadata.subject}
            </span>
          </div>
          <h3 className="card-title" style={{ marginTop: 8, fontSize: 18 }}>
            {activePaper.metadata.studentName} — Concept Mastery Map
          </h3>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {analyzedPapers.length > 1 && (
            <select
              aria-label="Select student report"
              className="form-select"
              value={activePaper.id}
              onChange={(e) => {
                setSelectedPaperId(e.target.value);
                setSelectedConceptId(null);
              }}
            >
              {analyzedPapers.map((paper) => (
                <option key={paper.id} value={paper.id}>
                  {paper.metadata.studentName} ({paper.metadata.subject} • {paper.analyzedAt})
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Overall Mastery & Category Breakdown KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Overall Concept Mastery</span>
            <div className="kpi-icon" style={{ background: '#eff6ff', color: '#1e3a8a' }}>
              <TrendingUp size={18} />
            </div>
          </div>
          <div className="kpi-value">
            {masteryReport.overallMastery !== null ? `${masteryReport.overallMastery}%` : 'Pending'}
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${masteryReport.overallMastery ?? 0}%`,
                background: 'linear-gradient(90deg, var(--navy-800), var(--purple-600))',
              }}
            />
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Strong (80%+)</span>
            <div className="kpi-icon" style={{ background: '#ecfdf5', color: '#047857' }}>
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div className="kpi-value">{masteryReport.counts.Strong}</div>
          <div className="kpi-trend">Well-understood concepts</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Developing (50–79%)</span>
            <div className="kpi-icon" style={{ background: '#f5f3ff', color: '#7c3aed' }}>
              <Eye size={18} />
            </div>
          </div>
          <div className="kpi-value">{masteryReport.counts.Developing}</div>
          <div className="kpi-trend">Partial understanding</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Needs Improvement (&lt;50%)</span>
            <div className="kpi-icon" style={{ background: '#fff1f2', color: '#be123c' }}>
              <AlertTriangle size={18} />
            </div>
          </div>
          <div className="kpi-value">{masteryReport.counts['Needs Improvement']}</div>
          <div className="kpi-trend">Priority review needed</div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
        {CATEGORY_FILTERS.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`btn ${categoryFilter === cat ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '7px 14px', fontSize: 12.5 }}
            onClick={() => setCategoryFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Concept Mastery Bars + Selected Concept Explanation */}
      <div className="grid-asymmetric">
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Concept Breakdown</h3>
              <p className="card-desc">
                Derived directly from Gemini AI question evaluations
              </p>
            </div>
            <span className="badge badge-navy">{filteredConcepts.length} Concepts</span>
          </div>

          {filteredConcepts.length === 0 ? (
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', padding: '16px 0' }}>
              No concepts fall under the "{categoryFilter}" category for this paper.
            </p>
          ) : (
            <div className="concept-grid">
              {filteredConcepts.map((concept) => {
                const isSelected = selectedConcept?.id === concept.id;
                return (
                  <button
                    key={concept.id}
                    type="button"
                    className={`concept-node ${isSelected ? 'selected' : ''}`}
                    onClick={() => setSelectedConceptId(concept.id)}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        width: '100%',
                        gap: 6,
                      }}
                    >
                      <span className="badge badge-navy">
                        {concept.questionCount}{' '}
                        {concept.questionCount === 1 ? 'Question' : 'Questions'}
                      </span>
                      <span className={`badge badge-${concept.tone}`}>
                        {concept.category}
                      </span>
                    </div>

                    <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--navy-950)' }}>
                      {concept.title}
                    </div>

                    <div style={{ width: '100%' }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: 12,
                          marginBottom: 5,
                        }}
                      >
                        <span style={{ color: 'var(--text-muted)' }}>
                          {concept.flaggedCount > 0
                            ? `${concept.flaggedCount} flagged for review`
                            : 'Evaluated'}
                        </span>
                        <strong style={{ color: 'var(--navy-900)' }}>
                          {concept.mastery !== null ? `${concept.mastery}%` : 'Pending'}
                        </strong>
                      </div>
                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{
                            width: `${concept.mastery ?? 0}%`,
                            background: concept.barColor,
                          }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Concept Details & Weak Concept Explanations */}
        <div
          className="card"
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 18,
            alignSelf: 'start',
          }}
        >
          {selectedConcept ? (
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span className="badge badge-purple">{selectedConcept.subject}</span>
                <span className={`badge badge-${selectedConcept.tone}`}>
                  {selectedConcept.category}
                </span>
              </div>

              <h3 style={{ fontSize: 19, fontWeight: 800, marginTop: 12 }}>
                {selectedConcept.title}
              </h3>

              <div
                style={{
                  marginTop: 14,
                  background: 'var(--bg-page)',
                  padding: 14,
                  borderRadius: 10,
                  border: '1px solid var(--border)',
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)' }}>
                  CONCEPT MASTERY SCORE
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--navy-900)', marginTop: 2 }}>
                  {selectedConcept.mastery !== null
                    ? `${selectedConcept.mastery}%`
                    : 'Pending Teacher Review'}
                </div>
              </div>

              {/* Explanations for mistakes / weak areas in this concept */}
              <div style={{ marginTop: 16 }}>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: 'var(--text-secondary)',
                    marginBottom: 8,
                  }}
                >
                  {selectedConcept.explanations.length > 0
                    ? 'Why the student struggled here'
                    : 'Concept Evaluation'}
                </div>

                {selectedConcept.explanations.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {selectedConcept.explanations.map((exp, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: 'var(--amber-50)',
                          border: '1px solid #fde68a',
                          borderRadius: 10,
                          padding: 11,
                          fontSize: 13,
                          color: '#78350f',
                          lineHeight: 1.55,
                        }}
                      >
                        {exp}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div
                    style={{
                      background: 'var(--emerald-50)',
                      border: '1px solid #a7f3d0',
                      borderRadius: 10,
                      padding: 12,
                      fontSize: 13,
                      color: 'var(--emerald-700)',
                      lineHeight: 1.55,
                    }}
                  >
                    All evaluated questions for this concept were answered correctly.
                  </div>
                )}
              </div>
            </div>
          ) : (
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
              Select a concept to view its breakdown.
            </p>
          )}

          {/* Weak Concepts Summary */}
          {masteryReport.weakConcepts.length > 0 && (
            <div
              style={{
                borderTop: '1px solid var(--border)',
                paddingTop: 14,
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: 'var(--rose-700)',
                  marginBottom: 8,
                }}
              >
                Weak Concepts Summary ({masteryReport.weakConcepts.length})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {masteryReport.weakConcepts.map((wc) => (
                  <div
                    key={wc.id}
                    style={{
                      fontSize: 12.5,
                      color: 'var(--text-secondary)',
                      lineHeight: 1.5,
                    }}
                  >
                    <strong style={{ color: 'var(--navy-950)' }}>{wc.title}</strong> (
                    {wc.mastery}%):{' '}
                    {wc.explanations[0] || 'Requires targeted practice.'}
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%', padding: '12px 16px' }}
            onClick={() => onNavigate('lessons')}
          >
            <BookOpenText size={16} />
            Open Personalized Lesson (Urdu & English)
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
