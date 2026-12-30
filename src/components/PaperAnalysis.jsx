import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Eye,
  BookOpenText,
  Network,
  UploadCloud,
  FileText,
  Sparkles,
} from 'lucide-react';

const STATUS_STYLE = {
  Correct: { Icon: CheckCircle2, tone: 'emerald' },
  'Partially Correct': { Icon: AlertTriangle, tone: 'amber' },
  Incorrect: { Icon: XCircle, tone: 'rose' },
  'Needs Teacher Review': { Icon: Eye, tone: 'purple' },
};

export default function PaperAnalysis({ analysisResult, onNavigate }) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (!analysisResult) {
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
            background: 'var(--purple-50)',
            color: 'var(--purple-700)',
            display: 'grid',
            placeItems: 'center',
            margin: '0 auto 14px',
          }}
        >
          <Sparkles size={26} />
        </div>
        <h2 style={{ fontSize: 19, fontWeight: 800 }}>No Paper Analyzed Yet</h2>
        <p
          style={{
            fontSize: 13.5,
            color: 'var(--text-secondary)',
            marginTop: 8,
            marginBottom: 20,
            lineHeight: 1.6,
          }}
        >
          Upload a handwritten student exam paper (JPG, PNG, or PDF) and click{' '}
          <strong>Analyze Paper</strong> to extract questions, evaluate answers with Gemini Vision,
          and generate a performance report.
        </p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onNavigate('upload')}
        >
          <UploadCloud size={16} />
          Go to Upload Student Paper
        </button>
      </div>
    );
  }

  const { metadata, analysis, previewDataUrl, isPdf } = analysisResult;
  const { hasAnswerKey, questions = [], strugglingConcepts = [], performanceReport } = analysis;

  const flaggedCount = questions.filter((q) => q.needsTeacherReview).length;

  return (
    <div>
      {/* Performance Report Header */}
      <div
        className="card"
        style={{
          marginBottom: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="badge badge-navy">{metadata.studentClass}</span>
            <span className="badge badge-purple">{metadata.subject}</span>
            <span className={`badge ${hasAnswerKey ? 'badge-emerald' : 'badge-amber'}`}>
              {hasAnswerKey ? 'Evaluated with Answer Key' : 'No Answer Key — Marks Not Assigned'}
            </span>
          </div>
          <h2 style={{ fontSize: 19, fontWeight: 800, marginTop: 8 }}>
            {metadata.studentName} — {metadata.fileName}
          </h2>
        </div>

        <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>
              MARKS AWARDED
            </div>
            <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--navy-900)' }}>
              {hasAnswerKey && performanceReport?.totalMarksAwarded !== null
                ? `${performanceReport.totalMarksAwarded} / ${
                    performanceReport.totalMarksPossible ?? metadata.totalMarks
                  }`
                : 'Unmarked'}
            </div>
          </div>

          {hasAnswerKey && performanceReport?.percentage !== null && (
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>
                SCORE %
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--purple-700)' }}>
                {Math.round(performanceReport.percentage)}%
              </div>
            </div>
          )}

          <div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>
              QUESTIONS
            </div>
            <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--navy-950)' }}>
              {questions.length}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>
              TEACHER REVIEW
            </div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: flaggedCount > 0 ? 'var(--amber-700)' : 'var(--emerald-700)',
              }}
            >
              {flaggedCount} Flagged
            </div>
          </div>
        </div>
      </div>

      {/* Performance Report & Struggling Concepts */}
      <div className="grid-2" style={{ marginBottom: 20 }}>
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Performance Report</h3>
              <p className="card-desc">Generated from Gemini Vision evaluation</p>
            </div>
          </div>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            {performanceReport?.summary}
          </p>
          {performanceReport?.strengths?.length > 0 && (
            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--emerald-700)', marginBottom: 6 }}>
                Strengths
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.55 }}>
                {performanceReport.strengths.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Concepts Struggling With</h3>
              <p className="card-desc">Topics recommended for targeted review</p>
            </div>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => onNavigate('lessons')}
            >
              Open Lessons <BookOpenText size={14} />
            </button>
          </div>

          {strugglingConcepts.length > 0 ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
              {strugglingConcepts.map((concept, idx) => (
                <span key={idx} className="badge badge-rose">
                  {concept}
                </span>
              ))}
            </div>
          ) : (
            <p style={{ fontSize: 13, color: 'var(--emerald-700)', fontWeight: 600 }}>
              No major concept gaps flagged in readable responses.
            </p>
          )}

          {performanceReport?.areasForImprovement?.length > 0 && (
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 6 }}>
                Areas for Improvement
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {performanceReport.areasForImprovement.map((area, idx) => (
                  <li key={idx}>{area}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Split View: Uploaded Paper Preview + Extracted Questions */}
      <div className="grid-asymmetric">
        {/* Left: Uploaded Paper */}
        <div className="card" style={{ alignSelf: 'start' }}>
          <div className="card-header">
            <div>
              <h3 className="card-title">Uploaded Handwritten Paper</h3>
              <p className="card-desc">{metadata.fileName}</p>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '6px 12px', fontSize: 12 }}
              onClick={() => onNavigate('upload')}
            >
              Upload Another
            </button>
          </div>

          <div
            style={{
              border: '1px solid var(--border)',
              borderRadius: 12,
              overflow: 'hidden',
              background: 'var(--bg-page)',
              minHeight: 260,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {isPdf || !previewDataUrl ? (
              <div style={{ padding: 28, textAlign: 'center' }}>
                <FileText size={42} color="var(--navy-800)" style={{ margin: '0 auto 10px' }} />
                <div style={{ fontWeight: 700, fontSize: 14 }}>PDF Exam Paper</div>
                <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4 }}>
                  {metadata.fileName}
                </p>
              </div>
            ) : (
              <img
                src={previewDataUrl}
                alt={`Uploaded exam paper for ${metadata.studentName}`}
                style={{ width: '100%', maxHeight: 540, objectFit: 'contain', display: 'block' }}
              />
            )}
          </div>
        </div>

        {/* Right: Question-by-Question Extraction & Evaluation */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {questions.map((item, idx) => {
            const styleMeta = STATUS_STYLE[item.status] || STATUS_STYLE['Needs Teacher Review'];
            const Icon = styleMeta.Icon;
            const isSelected = selectedIdx === idx;

            return (
              <div
                key={`${item.questionNumber}-${idx}`}
                className="card"
                onClick={() => setSelectedIdx(idx)}
                style={{
                  cursor: 'pointer',
                  borderColor: isSelected ? 'var(--purple-600)' : 'var(--border)',
                  boxShadow: isSelected
                    ? '0 0 0 3px rgba(124, 58, 237, 0.12)'
                    : 'var(--shadow-sm)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 10,
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                      <span className="badge badge-navy">{item.questionNumber}</span>
                      <span className="badge badge-purple">{item.concept}</span>
                    </div>
                    <h4 style={{ fontSize: 14.5, fontWeight: 700 }}>
                      {item.extractedQuestion}
                    </h4>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <span className={`badge badge-${styleMeta.tone}`}>
                      <Icon size={13} />
                      {item.status}
                    </span>
                    {hasAnswerKey && item.marksAwarded !== null && item.maxMarks !== null && (
                      <span className="badge badge-navy">
                        {item.marksAwarded} / {item.maxMarks}
                      </span>
                    )}
                  </div>
                </div>

                {/* Extracted Student Answer */}
                <div
                  style={{
                    marginTop: 10,
                    padding: '10px 12px',
                    borderRadius: 8,
                    background: 'var(--bg-page)',
                    border: '1px solid var(--border)',
                    fontSize: 13,
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 3 }}>
                    EXTRACTED STUDENT ANSWER
                  </div>
                  <div style={{ color: 'var(--navy-950)', lineHeight: 1.5 }}>
                    {item.studentAnswer}
                  </div>
                </div>

                {/* Evaluation Explanation */}
                <p
                  style={{
                    fontSize: 13,
                    color: 'var(--text-secondary)',
                    marginTop: 10,
                    lineHeight: 1.55,
                  }}
                >
                  {item.explanation}
                </p>

                {item.status !== 'Correct' && (
                  <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ padding: '6px 11px', fontSize: 12 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('mastery');
                      }}
                    >
                      <Network size={13} /> Concept Map
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ padding: '6px 11px', fontSize: 12 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('lessons');
                      }}
                    >
                      <BookOpenText size={13} /> Open Lesson (UR / EN)
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
