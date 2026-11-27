import React, { useCallback, useState } from 'react';
import { UploadCloud, FileText, AlertCircle, Sparkles } from 'lucide-react';
import Spinner from '../ui/Spinner';
import { uploadResume } from '../../api/resumes.api';
import useResumeStore from '../../store/resumeStore';

const ResumeUpload = ({ onSuccess }) => {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const handleFile = useCallback(
    async (file) => {
      if (!file) return;
      if (file.type !== 'application/pdf') {
        setError('Only PDF files are supported.');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setError('File must be under 5 MB.');
        return;
      }

      setError(null);
      setUploading(true);
      try {
        const formData = new FormData();
        formData.append('resume', file);
        const result = await uploadResume(formData);
        useResumeStore.getState().addResume(result);
        useResumeStore.getState().selectResume(result._id);
        onSuccess?.(result);
      } catch (err) {
        setError(err?.response?.data?.message ?? err?.message ?? 'Upload failed. Please try again.');
      } finally {
        setUploading(false);
      }
    },
    [onSuccess]
  );

  const onDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files[0];
      handleFile(file);
    },
    [handleFile]
  );

  const onInputChange = (e) => {
    handleFile(e.target.files[0]);
    e.target.value = '';
  };

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      className={`
        gradient-border relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border
        transition-all duration-300 ease-out cursor-pointer min-h-[280px] p-10
        ${dragging
          ? 'border-border-active bg-accent/10 scale-[1.01] shadow-glow'
          : 'border-border bg-white/[0.035] hover:bg-white/[0.055] hover:-translate-y-1 hover:shadow-glow'
        }
        ${uploading ? 'pointer-events-none opacity-70' : ''}
      `}
      onClick={() => !uploading && document.getElementById('resume-file-input').click()}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,.16),transparent_34%)] opacity-80" />
      <div className="absolute -top-24 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute -bottom-28 right-12 h-56 w-56 rounded-full bg-accent-secondary/20 blur-3xl" />

      <input
        id="resume-file-input"
        type="file"
        accept="application/pdf"
        className="sr-only"
        onChange={onInputChange}
      />

      {uploading ? (
        <div className="relative z-10 flex flex-col items-center">
          <Spinner size={38} className="text-accent mb-4" />
          <p className="text-lg font-bold text-text-primary">Uploading and parsing</p>
          <p className="text-sm text-text-muted mt-2">Extracting skills, context, and resume structure</p>
        </div>
      ) : (
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className={`w-20 h-20 rounded-3xl bg-primary border border-white/10 flex items-center justify-center mb-6 shadow-glow transition-all duration-300 ${dragging ? 'scale-110 rotate-3' : ''}`}>
            <UploadCloud size={34} className="text-white" />
          </div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.045] px-3 py-1 text-xs font-medium text-accent">
            <Sparkles size={13} />
            AI-ready document ingestion
          </div>
          <p className="text-2xl font-bold text-text-primary mb-2">Drop your resume here</p>
          <p className="max-w-xl text-sm text-text-secondary leading-relaxed">
            Upload a PDF to parse skills, normalize experience, and prepare it for agentic match analysis.
          </p>
          <p className="text-xs font-mono text-text-muted mt-6 flex items-center gap-2 rounded-full border border-border bg-base/40 px-3 py-2">
            <FileText size={13} />
            PDF only, max 5MB
          </p>
        </div>
      )}

      {error && (
        <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center gap-2 bg-red-500/10 border border-red-500/25 rounded-2xl px-4 py-3 backdrop-blur">
          <AlertCircle size={13} className="text-red-400 shrink-0" />
          <p className="text-xs text-red-400">{error}</p>
        </div>
      )}
    </div>
  );
};

export default ResumeUpload;
