import React, { useState } from 'react';
import { Clock, Users, CheckCircle2, HelpCircle } from 'lucide-react';
import { PERSONALIZED_LESSONS } from '../data/mockData';

export default function PersonalizedLessons() {
  const [selectedLessonId, setSelectedLessonId] = useState(PERSONALIZED_LESSONS[0].id);
  const [language, setLanguage] = useState('bilingual'); // 'en' | 'ur' | 'bilingual'
  const [selectedOption, setSelectedOption] = useState(null);

  const lesson =
    PERSONALIZED_LESSONS.find((l) => l.id === selectedLessonId) || PERSONALIZED_LESSONS[0];

  const handleLessonSwitch = (id) => {
    setSelectedLessonId(id);
    setSelectedOption(null);
  };

  return (
    <div>
      {/* Controls Bar: Lesson Selector + Language Toggle */}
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
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {PERSONALIZED_LESSONS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`btn ${selectedLessonId === item.id ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleLessonSwitch(item.id)}
            >
              {item.concept}
            </button>
          ))}
        </div>

        <div className="lang-toggle" role="group" aria-label="Lesson language">
          <button
            type="button"
            className={`lang-btn ${language === 'en' ? 'active' : ''}`}
            onClick={() => setLanguage('en')}
          >
            English
          </button>
          <button
            type="button"
            className={`lang-btn ${language === 'ur' ? 'active' : ''}`}
            onClick={() => setLanguage('ur')}
          >
            اردو (Urdu)
          </button>
          <button
            type="button"
            className={`lang-btn ${language === 'bilingual' ? 'active' : ''}`}
            onClick={() => setLanguage('bilingual')}
          >
            Bilingual
          </button>
        </div>
      </div>

      {/* Lesson Meta Banner */}
      <div
        className="card"
        style={{
          marginBottom: 20,
          background: 'linear-gradient(135deg, #ffffff 0%, #eff6ff 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div>
          <span className="badge badge-purple">{lesson.difficulty}</span>
          <h2 style={{ fontSize: 19, fontWeight: 800, marginTop: 8 }}>{lesson.concept}</h2>
        </div>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 13, color: 'var(--text-secondary)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Users size={15} color="var(--navy-800)" /> {lesson.studentGroup}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Clock size={15} color="var(--purple-700)" /> {lesson.duration}
          </span>
        </div>
      </div>

      {/* Lesson Content Grid */}
      <div className={language === 'bilingual' ? 'grid-2' : ''} style={{ marginBottom: 20 }}>
        {(language === 'en' || language === 'bilingual') && (
          <div className="card">
            <div className="card-header">
              <div>
                <span className="badge badge-navy" style={{ marginBottom: 6 }}>English Guide</span>
                <h3 className="card-title">{lesson.english.title}</h3>
              </div>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 16 }}>
              {lesson.english.summary}
            </p>
            <ol style={{ paddingLeft: 18, margin: 0, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13.5, lineHeight: 1.6 }}>
              {lesson.english.steps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
            <div
              style={{
                marginTop: 18,
                padding: 14,
                borderRadius: 10,
                background: 'var(--purple-50)',
                border: '1px solid var(--purple-100)',
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--purple-700)', marginBottom: 4 }}>
                Worked Example
              </div>
              <p style={{ fontSize: 13, color: 'var(--navy-950)', lineHeight: 1.6 }}>
                {lesson.english.workedExample}
              </p>
            </div>
          </div>
        )}

        {(language === 'ur' || language === 'bilingual') && (
          <div className="card">
            <div className="card-header" style={{ flexDirection: 'row-reverse' }}>
              <div style={{ textAlign: 'right' }}>
                <span className="badge badge-purple" style={{ marginBottom: 6 }}>اردو رہنمائی</span>
                <h3 className="card-title urdu-text">{lesson.urdu.title}</h3>
              </div>
            </div>
            <p className="urdu-text" style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: 14 }}>
              {lesson.urdu.summary}
            </p>
            <ol
              className="urdu-text"
              style={{
                paddingRight: 20,
                paddingLeft: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                fontSize: 15,
              }}
            >
              {lesson.urdu.steps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
            <div
              style={{
                marginTop: 18,
                padding: 14,
                borderRadius: 10,
                background: 'var(--navy-50)',
                border: '1px solid #dbeafe',
              }}
            >
              <div className="urdu-text" style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy-800)', marginBottom: 4 }}>
                حل شدہ مثال
              </div>
              <p className="urdu-text" style={{ fontSize: 14.5, color: 'var(--navy-950)' }}>
                {lesson.urdu.workedExample}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Quick Practice Check */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <HelpCircle size={18} color="var(--purple-600)" /> Quick Concept Check
            </h3>
            <p className="card-desc">Interactive frontend practice question</p>
          </div>
        </div>

        <p style={{ fontSize: 14.5, fontWeight: 600, marginBottom: 12 }}>{lesson.quiz.question}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {lesson.quiz.options.map((option, index) => {
            const isChosen = selectedOption === index;
            const isCorrect = index === lesson.quiz.correctIndex;
            let borderColor = 'var(--border)';
            let bg = 'var(--bg-card)';

            if (selectedOption !== null && isChosen) {
              borderColor = isCorrect ? 'var(--emerald-700)' : 'var(--rose-700)';
              bg = isCorrect ? 'var(--emerald-50)' : 'var(--rose-50)';
            }

            return (
              <button
                key={option}
                type="button"
                onClick={() => setSelectedOption(index)}
                style={{
                  textAlign: 'left',
                  padding: '11px 14px',
                  borderRadius: 10,
                  border: `1.5px solid ${borderColor}`,
                  background: bg,
                  fontSize: 13.5,
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>{option}</span>
                {selectedOption !== null && isChosen && isCorrect && (
                  <span className="badge badge-emerald">
                    <CheckCircle2 size={13} /> Correct
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
