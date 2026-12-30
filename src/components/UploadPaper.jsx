import React, { useEffect, useRef, useState } from 'react';
import {
  UploadCloud,
  FileImage,
  FileText,
  CheckCircle2,
  AlertCircle,
  Trash2,
  FolderOpen,
  Sparkles,
  ArrowRight,
  Loader2,
  X,
} from 'lucide-react';

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'application/pdf'];
const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.pdf'];

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getFileExtension(filename) {
  const idx = filename.lastIndexOf('.');
  return idx !== -1 ? filename.slice(idx).toLowerCase() : '';
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read file preview.'));
    reader.readAsDataURL(file);
  });
}

export default function UploadPaper({ onAnalysisComplete }) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [rawFile, setRawFile] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [formState, setFormState] = useState({
    studentName: '',
    studentClass: 'Grade 9-A',
    subject: 'Mathematics',
    totalMarks: '25',
    answerKey: '',
  });

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const validateAndSetFile = (file) => {
    if (!file) return;

    const ext = getFileExtension(file.name);
    const isValidType =
      ALLOWED_MIME_TYPES.includes(file.type) || ALLOWED_EXTENSIONS.includes(ext);

    if (!isValidType) {
      setErrorMsg(
        `Unsupported file format "${file.name}". Please upload a JPG, PNG, or PDF file.`
      );
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrorMsg(
        `File "${file.name}" (${formatFileSize(file.size)}) exceeds the 10 MB maximum size limit.`
      );
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    const nextUrl = URL.createObjectURL(file);
    setErrorMsg('');
    setRawFile(file);
    setUploadedFile({
      name: file.name,
      size: formatFileSize(file.size),
      type: file.type || (ext === '.pdf' ? 'application/pdf' : 'image/jpeg'),
      isPdf: file.type === 'application/pdf' || ext === '.pdf',
    });
    setPreviewUrl(nextUrl);
  };

  const handleRemoveFile = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setRawFile(null);
    setUploadedFile(null);
    setPreviewUrl(null);
    setErrorMsg('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    validateAndSetFile(file);
  };

  const handleAnalyzeClick = async () => {
    if (!rawFile || !uploadedFile) {
      setErrorMsg('Please upload a handwritten exam paper (JPG, PNG, or PDF) before analyzing.');
      return;
    }
    if (!formState.studentName.trim()) {
      setErrorMsg('Please enter the student name.');
      return;
    }
    const marks = Number(formState.totalMarks);
    if (!formState.totalMarks || Number.isNaN(marks) || marks <= 0) {
      setErrorMsg('Please enter valid total marks greater than 0.');
      return;
    }

    setErrorMsg('');
    setIsAnalyzing(true);

    try {
      const formData = new FormData();
      formData.append('paper', rawFile);
      formData.append('studentName', formState.studentName.trim());
      formData.append('studentClass', formState.studentClass);
      formData.append('subject', formState.subject);
      formData.append('totalMarks', formState.totalMarks);
      formData.append('answerKey', formState.answerKey);

      const response = await fetch('/api/analyze-paper', {
        method: 'POST',
        body: formData,
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error || 'Failed to analyze the exam paper.');
      }

      const previewDataUrl = uploadedFile.isPdf ? null : await readFileAsDataUrl(rawFile);

      onAnalysisComplete({
        metadata: payload.metadata,
        analysis: payload.analysis,
        previewDataUrl,
        isPdf: uploadedFile.isPdf,
      });
    } catch (err) {
      setErrorMsg(err.message || 'An unexpected error occurred while analyzing the paper.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="grid-asymmetric">
      {/* Left: Upload Dropzone & Student Paper Details */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Upload Handwritten Student Paper</h3>
            <p className="card-desc">
              Upload a scanned exam paper as JPG, PNG, or PDF (max 10 MB).
            </p>
          </div>
          <span className="badge badge-navy">JPG • PNG • PDF</span>
        </div>

        {/* Validation / API Error Alert */}
        {errorMsg && (
          <div
            role="alert"
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 10,
              padding: '12px 14px',
              marginBottom: 16,
              borderRadius: 10,
              background: 'var(--rose-50)',
              border: '1px solid #fecdd3',
              color: 'var(--rose-700)',
              fontSize: 13,
              fontWeight: 500,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
              <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{errorMsg}</span>
            </div>
            <button
              type="button"
              onClick={() => setErrorMsg('')}
              aria-label="Dismiss error"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--rose-700)',
                padding: 2,
                display: 'inline-flex',
              }}
            >
              <X size={15} />
            </button>
          </div>
        )}

        {/* Drag & Drop Upload Area */}
        <div
          className={`dropzone ${isDragging ? 'dragging' : ''}`}
          onClick={() => !isAnalyzing && fileInputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            if (!isAnalyzing) setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !isAnalyzing) {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
            style={{ display: 'none' }}
            onChange={(e) => validateAndSetFile(e.target.files?.[0])}
            disabled={isAnalyzing}
          />
          <div className="dropzone-icon">
            <UploadCloud size={24} />
          </div>
          <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--navy-950)' }}>
            Drag & drop handwritten paper here
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 6, marginBottom: 14 }}>
            Supports JPG, PNG, and PDF files up to 10 MB
          </p>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={isAnalyzing}
            onClick={(e) => {
              e.stopPropagation();
              fileInputRef.current?.click();
            }}
          >
            <FolderOpen size={15} />
            Browse Files
          </button>
        </div>

        {/* Student & Paper Metadata Fields */}
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="student-name">Student Name</label>
            <input
              id="student-name"
              type="text"
              className="form-input"
              placeholder="e.g., Ayesha Khan"
              value={formState.studentName}
              disabled={isAnalyzing}
              onChange={(e) =>
                setFormState({ ...formState, studentName: e.target.value })
              }
            />
          </div>

          <div className="form-field">
            <label htmlFor="student-class">Class</label>
            <select
              id="student-class"
              className="form-select"
              value={formState.studentClass}
              disabled={isAnalyzing}
              onChange={(e) =>
                setFormState({ ...formState, studentClass: e.target.value })
              }
            >
              <option value="Grade 8-A">Grade 8-A</option>
              <option value="Grade 9-A">Grade 9-A</option>
              <option value="Grade 9-B">Grade 9-B</option>
              <option value="Grade 10-A">Grade 10-A</option>
              <option value="Grade 10-B">Grade 10-B</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="paper-subject">Subject</label>
            <select
              id="paper-subject"
              className="form-select"
              value={formState.subject}
              disabled={isAnalyzing}
              onChange={(e) =>
                setFormState({ ...formState, subject: e.target.value })
              }
            >
              <option value="Mathematics">Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="English">English</option>
              <option value="Urdu">Urdu</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="total-marks">Total Marks</label>
            <input
              id="total-marks"
              type="number"
              min="1"
              max="500"
              className="form-input"
              placeholder="e.g., 25"
              value={formState.totalMarks}
              disabled={isAnalyzing}
              onChange={(e) =>
                setFormState({ ...formState, totalMarks: e.target.value })
              }
            />
          </div>
        </div>

        {/* Optional Teacher Answer Key */}
        <div className="form-field" style={{ marginTop: 14 }}>
          <label htmlFor="answer-key">
            Teacher Answer Key (Optional — leave blank if unavailable)
          </label>
          <textarea
            id="answer-key"
            rows={3}
            className="form-input"
            placeholder="Paste expected answers & mark allocation per question (e.g., Q1: x = 2, 3 [5 marks]...). If left blank, Gemini will evaluate answers without inventing marks."
            value={formState.answerKey}
            disabled={isAnalyzing}
            onChange={(e) =>
              setFormState({ ...formState, answerKey: e.target.value })
            }
            style={{ resize: 'vertical', lineHeight: 1.5 }}
          />
        </div>
      </div>

      {/* Right: Uploaded File Preview & Analyze Action */}
      <div
        className="card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 18,
        }}
      >
        <div>
          <div className="card-header">
            <div>
              <h3 className="card-title">Paper Preview</h3>
              <p className="card-desc">Verify the uploaded sheet and details</p>
            </div>
            {uploadedFile ? (
              <span className="badge badge-emerald">
                <CheckCircle2 size={13} /> Ready
              </span>
            ) : (
              <span className="badge badge-purple">Waiting for file</span>
            )}
          </div>

          {uploadedFile ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {/* File Info Row with Remove Option */}
              <div
                style={{
                  background: 'var(--bg-page)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  padding: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 9,
                      background: 'var(--purple-100)',
                      color: 'var(--purple-700)',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {uploadedFile.isPdf ? <FileText size={19} /> : <FileImage size={19} />}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div
                      title={uploadedFile.name}
                      style={{
                        fontWeight: 600,
                        fontSize: 13.5,
                        color: 'var(--navy-950)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {uploadedFile.name}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                      {uploadedFile.size} • {uploadedFile.isPdf ? 'PDF Document' : 'Image'}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleRemoveFile}
                  disabled={isAnalyzing}
                  aria-label="Remove uploaded file"
                  style={{
                    padding: '7px 10px',
                    fontSize: 12,
                    color: 'var(--rose-700)',
                    borderColor: '#fecdd3',
                    flexShrink: 0,
                  }}
                >
                  <Trash2 size={14} />
                  Remove
                </button>
              </div>

              {/* Visual File Preview */}
              <div
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  overflow: 'hidden',
                  background: 'var(--bg-page)',
                  minHeight: 200,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {uploadedFile.isPdf ? (
                  <div style={{ padding: 24, textAlign: 'center' }}>
                    <FileText
                      size={40}
                      color="var(--navy-800)"
                      style={{ margin: '0 auto 10px' }}
                    />
                    <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--navy-950)' }}>
                      PDF Paper Attached
                    </div>
                    <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4, marginBottom: 12 }}>
                      {uploadedFile.name}
                    </p>
                    <a
                      href={previewUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary"
                      style={{ padding: '7px 12px', fontSize: 12, textDecoration: 'none' }}
                    >
                      Open PDF Preview
                    </a>
                  </div>
                ) : (
                  <img
                    src={previewUrl}
                    alt={`Preview of ${uploadedFile.name}`}
                    style={{
                      width: '100%',
                      maxHeight: 280,
                      objectFit: 'contain',
                      display: 'block',
                    }}
                  />
                )}
              </div>
            </div>
          ) : (
            <div
              style={{
                border: '1px dashed var(--border-strong)',
                borderRadius: 12,
                padding: '38px 18px',
                textAlign: 'center',
                background: 'var(--bg-page)',
                color: 'var(--text-muted)',
              }}
            >
              <FileImage size={32} style={{ margin: '0 auto 10px', opacity: 0.6 }} />
              <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-secondary)' }}>
                No paper uploaded yet
              </div>
              <p style={{ fontSize: 12.5, marginTop: 4 }}>
                Upload a JPG, PNG, or PDF on the left to see its preview here.
              </p>
            </div>
          )}

          {/* Metadata Summary */}
          <div
            style={{
              marginTop: 16,
              padding: 12,
              borderRadius: 10,
              background: 'var(--bg-subtle)',
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: 8,
              fontSize: 12.5,
            }}
          >
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Student: </span>
              <strong>{formState.studentName.trim() || 'Not entered'}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Class: </span>
              <strong>{formState.studentClass}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Subject: </span>
              <strong>{formState.subject}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Total Marks: </span>
              <strong>{formState.totalMarks || '—'}</strong>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          disabled={isAnalyzing}
          style={{
            width: '100%',
            padding: '12px 16px',
            opacity: isAnalyzing ? 0.8 : 1,
          }}
          onClick={handleAnalyzeClick}
        >
          {isAnalyzing ? (
            <>
              <Loader2 size={16} className="spin" />
              Analyzing Paper with Gemini AI...
            </>
          ) : (
            <>
              <Sparkles size={16} />
              Analyze Paper
              <ArrowRight size={16} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
