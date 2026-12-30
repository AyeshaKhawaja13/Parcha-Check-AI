const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

export async function makeCheckedImages(session) {
  const pages = session.imagePreviews?.length ? session.imagePreviews : [session.imagePreview].filter(Boolean);
  const { questions = [], hasAnswerKey, performanceReport: r } = session.analysis;
  return Promise.all(pages.map(async (src, p) => {
    const img = await load(src);
    const c = document.createElement('canvas');
    const w = (c.width = Math.min(img.width, 1600));
    const h = (c.height = (img.height * w) / img.width);
    const g = c.getContext('2d');
    g.drawImage(img, 0, 0, w, h);
    const u = Math.min(w / 40, h / (3 * Math.max(1, questions.length / pages.length)));
    g.fillStyle = g.strokeStyle = '#dc2626';
    g.lineWidth = u / 5;
    g.font = `700 ${u}px Caveat, cursive`;
    const mine = questions.filter((q, i) => (q.page ? q.page - 1 : i % pages.length) === p);
    mine.forEach((q, i) => {
      const x = Math.min(w - u * 4, q.answerX != null ? (q.answerX / 1000) * w : w - u * 4);
      const y = q.answerY != null ? (q.answerY / 1000) * h : ((i + 1) * h) / (mine.length + 1);
      const mark = q.status === 'Correct' ? '✓' : q.status === 'Incorrect' ? '✗' : q.status === 'Partially Correct' ? '½' : '?';
      g.font = `700 ${u * 2}px sans-serif`;
      g.fillText(mark, x, y);
      g.font = `700 ${u}px Caveat, cursive`;
      const label = hasAnswerKey && q.marksAwarded != null ? `${q.marksAwarded}/${q.maxMarks}` : '';
      g.fillText(`${q.questionNumber} ${label}`, x, y + u * 1.2);
    });
    if (p === 0 && hasAnswerKey && r?.totalMarksAwarded != null) {
      g.font = `700 ${u * 1.6}px Caveat, cursive`;
      g.fillText(`Total: ${r.totalMarksAwarded}/${r.totalMarksPossible}`, u, u * 2);
    }
    return c.toDataURL('image/jpeg', 0.92);
  }));
}
