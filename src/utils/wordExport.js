import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
} from 'docx';

function triggerBlobDownload(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function makeTable(headers, rows) {
  const border = { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' };
  const borders = { top: border, bottom: border, left: border, right: border };

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: headers.map(
          (h) =>
            new TableCell({
              borders,
              shading: { fill: '0F172A' },
              children: [
                new Paragraph({
                  children: [new TextRun({ text: String(h), bold: true, color: 'FFFFFF', size: 20 })],
                }),
              ],
            })
        ),
      }),
      ...rows.map(
        (row) =>
          new TableRow({
            children: row.map(
              (cell) =>
                new TableCell({
                  borders,
                  children: [
                    new Paragraph({
                      children: [new TextRun({ text: String(cell ?? ''), size: 20 })],
                    }),
                  ],
                })
            ),
          })
      ),
    ],
  });
}

/**
 * Generates and downloads an editable Word (.docx) document for checked paper notes.
 */
export async function downloadStudyNotesDocx({ session, mode = 'complete', lessonLang = 'en' }) {
  const { metadata, analysis, lessons = {} } = session;
  const allQuestions = analysis?.questions || [];
  const questions =
    mode === 'wrong' ? allQuestions.filter((q) => q.status !== 'Correct') : allQuestions;
  const isWrongOnly = mode === 'wrong';

  const children = [
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      children: [
        new TextRun({
          text: isWrongOnly
            ? 'Preparation Notes — Weak & Wrong Questions'
            : 'Complete Checked Paper & Study Notes',
          bold: true,
        }),
      ],
    }),
    new Paragraph({
      children: [
        new TextRun({ text: `Student: ${metadata?.studentName || 'Student'}   |   `, bold: true }),
        new TextRun({ text: `Paper: ${session.fileName}` }),
      ],
      spacing: { after: 200 },
    }),
  ];

  if (analysis?.performanceReport?.summary) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: 'Overall Summary', bold: true })],
      }),
      new Paragraph({
        text: analysis.performanceReport.summary,
        spacing: { after: 200 },
      })
    );
  }

  children.push(
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      children: [
        new TextRun({
          text: isWrongOnly ? 'Questions Needing Revision' : 'Checked Questions & Explanations',
          bold: true,
        }),
      ],
    })
  );

  for (const q of questions) {
    const marksText =
      analysis?.hasAnswerKey && q.marksAwarded !== null ? ` (${q.marksAwarded}/${q.maxMarks})` : '';
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `${q.questionNumber}: ${q.extractedQuestion} — ${q.status}${marksText}`,
            bold: true,
          }),
        ],
        spacing: { before: 140 },
      }),
      new Paragraph({
        children: [
          new TextRun({ text: 'Student Answer: ', bold: true }),
          new TextRun({ text: q.studentAnswer || '' }),
        ],
      }),
      new Paragraph({
        children: [
          new TextRun({ text: 'Explanation: ', bold: true }),
          new TextRun({ text: [q.explanation, q.explanationRoman].filter(Boolean).join(' | ') }),
        ],
        spacing: { after: 120 },
      })
    );
  }

  if (analysis?.teacherComments?.length > 0) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "Teacher's Comments — Weak Points to Revise", bold: true })],
        spacing: { before: 200 },
      })
    );
    for (const c of analysis.teacherComments) {
      children.push(new Paragraph({ text: c, spacing: { after: 60 } }));
    }
  }

  for (const [conceptName, lessonData] of Object.entries(lessons)) {
    const c = lessonLang === 'ur' ? lessonData.urdu : lessonData.english;
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: `${conceptName}: ${c.title}`, bold: true })],
        spacing: { before: 240 },
      }),
      new Paragraph({ text: c.simpleExplanation || '', spacing: { after: 100 } })
    );
    for (const st of c.steps || []) {
      children.push(new Paragraph({ text: `• ${st}`, spacing: { after: 40 } }));
    }
  }

  const doc = new Document({ sections: [{ children }] });
  const blob = await Packer.toBlob(doc);
  const baseName = (session.fileName || 'paper').replace(/\.[^.]+$/, '');
  const suffix = isWrongOnly ? 'wrong-questions-notes' : 'complete-paper-notes';
  triggerBlobDownload(blob, `${baseName}-${suffix}.docx`);
}

/**
 * Generates and downloads an editable Word (.docx) version of an AI-tailored study document.
 */
export async function downloadTailoredDocx(docData) {
  if (!docData) return;

  const children = [
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      children: [new TextRun({ text: docData.title || 'Study Notes', bold: true })],
    }),
  ];

  if (docData.subtitle) {
    children.push(
      new Paragraph({
        children: [new TextRun({ text: docData.subtitle, bold: true })],
        spacing: { after: 200 },
      })
    );
  }

  if (docData.infoTable?.length > 0) {
    children.push(
      makeTable(
        ['Details', 'Information'],
        docData.infoTable.map((r) => [r.label, r.value])
      ),
      new Paragraph({ text: '', spacing: { after: 160 } })
    );
  }

  for (const sec of docData.sections || []) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: sec.heading || '', bold: true })],
        spacing: { before: 200 },
      })
    );
    if (sec.body) {
      children.push(new Paragraph({ text: sec.body, spacing: { after: 100 } }));
    }
    if (sec.table?.headers?.length > 0 && sec.table?.rows?.length > 0) {
      children.push(
        makeTable(sec.table.headers, sec.table.rows),
        new Paragraph({ text: '', spacing: { after: 120 } })
      );
    }
    for (const b of sec.bullets || []) {
      children.push(new Paragraph({ text: `• ${b}`, spacing: { after: 50 } }));
    }
    for (const ex of sec.examples || []) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: 'Example / Solution: ', bold: true }),
            new TextRun({ text: ex }),
          ],
          spacing: { before: 60, after: 80 },
        })
      );
    }
    if (sec.codeBlock) {
      children.push(
        new Paragraph({
          children: [new TextRun({ text: sec.codeBlock, font: 'Consolas', size: 18 })],
          spacing: { before: 80, after: 120 },
        })
      );
    }
  }

  if (docData.conclusion) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: 'Conclusion', bold: true })],
        spacing: { before: 200 },
      }),
      new Paragraph({ text: docData.conclusion })
    );
  }

  const doc = new Document({ sections: [{ children }] });
  const blob = await Packer.toBlob(doc);
  const rawName = (docData.fileName || 'study-notes').replace(/\.[^.]+$/, '');
  triggerBlobDownload(blob, `${rawName}.docx`);
}
