import React, { useState } from 'react';
import { FileText, MoreVertical, Zap, Clock, Trash2, Eye } from 'lucide-react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { deleteResume } from '../../api/resumes.api';
import useResumeStore from '../../store/resumeStore';

const ResumeCard = ({ resume, onAnalyze }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const { _id, fileName, extractedSkills = [], uploadedAt } = resume;

  const skillCount = Array.isArray(extractedSkills) ? extractedSkills.length : 0;
  const isPending = skillCount === 0;

  const formattedDate = uploadedAt
    ? new Date(uploadedAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : '—';

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this resume?')) return;
    setDeleting(true);
    try {
      await deleteResume(_id);
      useResumeStore.getState().removeResume(_id);
    } catch (err) {
      console.error('Delete failed:', err);
      alert(err?.response?.data?.message ?? 'Failed to delete resume. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="relative premium-card rounded-2xl p-5 hover-lift group">
      {/* Header row */}
      <div className="flex items-start justify-between mb-5">
        <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shadow-soft">
          <FileText size={22} className="text-red-300" />
        </div>

        {/* Kebab menu */}
        <div className="relative">
          <button
            onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen); }}
            className="w-9 h-9 flex items-center justify-center rounded-xl text-text-muted hover:text-text-primary hover:bg-hover opacity-0 group-hover:opacity-100 transition-all duration-300"
          >
            <MoreVertical size={16} />
          </button>
          {menuOpen && (
            <div
              className="absolute right-0 top-10 w-40 glass-panel border border-border rounded-2xl shadow-premium z-20 py-1"
              onMouseLeave={() => setMenuOpen(false)}
            >
              <button
                onClick={(e) => { e.stopPropagation(); setMenuOpen(false); }}
                className="w-full flex items-center gap-2 px-3 py-2.5 text-xs text-text-secondary hover:text-text-primary hover:bg-hover transition-colors"
              >
                <Eye size={13} />
                View details
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="w-full flex items-center gap-2 px-3 py-2.5 text-xs text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 size={13} />
                {deleting ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* File name */}
      <p className="text-base font-bold text-text-primary mb-2 truncate" title={fileName}>
        {fileName?.replace('.pdf', '') ?? 'Untitled'}
      </p>
      <p className="text-xs text-text-muted flex items-center gap-1.5 mb-5">
        <Clock size={12} />
        Uploaded: {formattedDate}
      </p>

      {/* Skills footer */}
      <div className="mb-5 rounded-2xl border border-border bg-white/[0.035] px-4 py-3">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-mono uppercase tracking-widest text-text-muted">
            Skills detected
          </p>
          {isPending ? (
            <Badge variant="warning" dot>Pending</Badge>
          ) : (
            <Badge variant="success" dot>Parsed</Badge>
          )}
        </div>
        {isPending ? (
          <p className="text-sm text-text-secondary">Awaiting extraction</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {extractedSkills.slice(0, 3).map((skill) => (
              <span key={skill} className="rounded-full border border-border bg-base/40 px-2.5 py-1 text-xs text-text-secondary">
                {skill}
              </span>
            ))}
            {skillCount > 3 && (
              <span className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                +{skillCount - 3}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-2xl font-bold text-text-primary">{skillCount}</p>
          <p className="text-xs text-text-muted">skill signals</p>
        </div>
        <Button
          size="sm"
          variant="primary"
          icon={<Zap size={12} />}
          onClick={(e) => {
            e.stopPropagation();
            onAnalyze?.(_id);
          }}
        >
          Analyze
        </Button>
      </div>
    </div>
  );
};

export default ResumeCard;
