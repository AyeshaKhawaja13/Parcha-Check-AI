import { jsPDF } from 'jspdf';
import { makeCheckedImages } from './checkedImage';

// Text is drawn on a canvas so that any script and math symbol prints correctly.
function textPages(blocks) {
  const pages = [];
  let g, y;
  const newPage = () => {
    const c = document.createElement('canvas');
    c.width = 1240; c.height = 1754;
    g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    pages.push(c); y = 100;
  };
  newPage();
  blocks.forEach(([text, bold, color]) => {
    const font = `${bold ? 700 : 400} 26px Inter, sans-serif`;
    const lines = [];
    String(text).split('\n').forEach((part) => {
      let line = '';
      part.split(' ').forEach((word) => {
        g.font = font;
        if (line && g.measureText(`${line} ${word}`).width > 1080) { lines.push(line); line = word; }
        else line = line ? `${line} ${word}` : word;
      });
      lines.push(line);
    });
    lines.forEach((line) => {
      if (y > 1660) newPage();
      g.font = font; g.fillStyle = color || '#111827';
      g.fillText(line, 80, y); y += 38;
    });
    y += 14;
  });
  return pages.map((c) => c.toDataURL('image/jpeg', 0.92));
}

async function save(images, name) {
  const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
  for (let i = 0; i < images.length; i += 1) {
    if (i) pdf.addPage();
    const p = pdf.getImageProperties(images[i]);
    const k = Math.min(210 / p.width, 297 / p.height);
    pdf.addImage(images[i], 'JPEG', (210 - p.width * k) / 2, 0, p.width * k, p.height * k);
  }
  pdf.save(name);
}

export async function downloadMarkedPdf(session) {
  const { questions = [] } = session.analysis;
  const blocks = [['Where marks were lost', true]];
  questions.forEach((q) => {
    const lost = q.marksAwarded != null && q.maxMarks != null ? q.maxMarks - q.marksAwarded : null;
    blocks.push([`${q.questionNumber}: ${q.status}${lost != null ? ` (${q.marksAwarded}/${q.maxMarks}, marks lost: ${lost})` : ''}`, true, lost > 0 ? '#dc2626' : undefined]);
    blocks.push([`Question: ${q.extractedQuestion || ''}\nStudent answer: ${q.studentAnswer || ''}\nCorrect answer: ${q.correctAnswer || ''}`]);
    blocks.push([`English: ${q.explanation || ''}\nRoman Urdu: ${q.explanationRoman || ''}`]);
  });
  const marked = await makeCheckedImages(session);
  await save([...marked, ...textPages(blocks)], 'marked-paper.pdf');
}

export async function downloadAnswerKeyPdf(session) {
  const blocks = [['Answer key', true]];
  (session.analysis.questions || []).forEach((q) => {
    blocks.push([`${q.questionNumber}${q.maxMarks != null ? ` [${q.maxMarks} marks]` : ''}: ${q.extractedQuestion || ''}`, true]);
    blocks.push([`Answer: ${q.correctAnswer || 'Not available'}`]);
  });
  await save(textPages(blocks), 'answer-key.pdf');
}
