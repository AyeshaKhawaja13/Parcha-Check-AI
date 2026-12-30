import React, { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { downloadMarkedPdf, downloadAnswerKeyPdf } from '../utils/reportPdf';
import { makeCheckedImages } from '../utils/checkedImage';

export default function CheckedExtras({ session, noteDownloads = [], busy = false }) {
  const [images, setImages] = useState([]);
  const [note, setNote] = useState('');
  useEffect(() => {
    setImages([]);
    makeCheckedImages(session).then(setImages).catch(() => setNote('Checked image could not be made.'));
    return () => window.speechSynthesis?.cancel();
  }, [session.id]);

  const speak = (lang) => {
    const tts = window.speechSynthesis;
    if (!tts) return setNote('This browser does not support voice.');
    tts.cancel();
    const roman = lang === 'roman';
    const voice = tts.getVoices().find((v) => v.lang === (roman ? 'en-IN' : 'en-US'));
    const { questions = [], performanceReport, teacherComments = [], teacherCommentsRoman = [] } = session.analysis;
    const parts = questions.map((q) => (roman
      ? [`Sawal ${q.questionNumber}. ${q.extractedQuestion || ''}`, `Student ka jawab: ${q.studentAnswer || ''}`, `Sahi jawab: ${q.correctAnswer || ''}`, q.explanationRoman || q.explanation]
      : [`Question ${q.questionNumber}. ${q.extractedQuestion || ''}`, `Student answer: ${q.studentAnswer || ''}`, `Correct answer: ${q.correctAnswer || ''}`, q.explanation]
    ).filter(Boolean).join('. '));
    parts.push(...(roman ? teacherCommentsRoman : [performanceReport?.summary, ...teacherComments]));
    // Short pieces, because some browsers stop in the middle of long speech.
    parts.filter(Boolean).flatMap((t) => t.match(/.{1,180}(\s|$)|\S+/g) || []).forEach((text) => {
      const s = new SpeechSynthesisUtterance(text);
      s.lang = roman ? 'en-IN' : 'en-US';
      if (voice) s.voice = voice;
      tts.speak(s);
    });
  };

  const downloads = [
    ['Marked paper (PDF)', () => downloadMarkedPdf(session).catch(() => setNote('The marked PDF could not be made.'))],
    ['Answer key (PDF)', () => downloadAnswerKeyPdf(session).catch(() => setNote('The answer key could not be made.'))],
    ...noteDownloads,
  ];

  return (
    <div className="result-summary-box checked-extras">
      <section className="download-panel">
        <h3 className="extras-title">Downloads</h3>
        <div className="extras-grid">
          {downloads.map(([label, onClick]) => (
            <button key={label} type="button" className="btn btn-secondary" disabled={busy} onClick={onClick}>
              <Download size={15} />
              {label}
            </button>
          ))}
        </div>
      </section>
      <section>
        <h3 className="extras-title">Listen</h3>
        <div className="extras-grid">
          <button type="button" className="btn btn-primary" onClick={() => speak('en')}>English</button>
          <button type="button" className="btn btn-primary" onClick={() => speak('roman')}>Roman Urdu</button>
          <button type="button" className="btn btn-secondary" onClick={() => window.speechSynthesis?.cancel()}>Stop voice</button>
        </div>
      </section>
      {note && <p role="alert">{note}</p>}
      {(session.isPdf || session.isDocx) && <p>A marked image is available for photo uploads (JPG or PNG).</p>}
      {images.length > 0 && (
        <section>
          <h3 className="extras-title">Checked pages</h3>
          <div className="checked-pages">
            {images.map((src, i) => (
              <figure key={i}>
                <img src={src} alt={`Checked page ${i + 1}`} />
                <a className="btn btn-secondary" href={src} download={`checked-page-${i + 1}.jpg`}>
                  <Download size={14} />
                  Page {i + 1}
                </a>
              </figure>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
