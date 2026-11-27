import React, { useEffect, useState } from 'react';
import { Filter, ArrowUpDown, FileCheck2, Clock3, Layers3, FileText } from 'lucide-react';
import ResumeCard from './ResumeCard';
import EmptyState from '../ui/EmptyState';
import Spinner from '../ui/Spinner';
import Button from '../ui/Button';
import { useNavigate } from 'react-router-dom';
import { listResumes } from '../../api/resumes.api';
import useResumeStore from '../../store/resumeStore';

const StatTile = ({ icon: Icon, label, value, subtitle }) => (
  <div className="premium-card rounded-2xl p-5 flex-1 min-w-0 hover-lift">
    <div className="mb-4 flex items-center justify-between gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white/[0.045] text-accent">
        <Icon size={18} />
      </div>
      <span className="rounded-full border border-border bg-white/[0.035] px-2 py-1 text-xs text-text-muted">Live</span>
    </div>
    <p className="text-xs font-mono uppercase tracking-widest text-text-muted mb-2">{label}</p>
    <p className="text-4xl font-bold text-text-primary">{value}</p>
    <p className="mt-2 text-xs text-text-secondary">{subtitle}</p>
  </div>
);

const ResumeList = () => {
  const navigate = useNavigate();
  const resumes = useResumeStore((s) => s.resumes);
  const setResumes = useResumeStore((s) => s.setResumes);
  const selectResume = useResumeStore((s) => s.selectResume);
  const [loading, setLoading] = useState(true);
  const [sortNewest, setSortNewest] = useState(true);

  useEffect(() => {
    const fetchResumes = async () => {
      setLoading(true);
      try {
        const data = await listResumes();
        setResumes(data);
      } catch (err) {
        console.error('Failed to fetch resumes:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchResumes();
  }, [setResumes]);

  const total = resumes.length;
  const analyzed = resumes.filter((r) => r.extractedSkills?.length > 0).length;
  const pending = total - analyzed;

  const sorted = [...resumes].sort((a, b) => {
    const aDate = new Date(a.uploadedAt);
    const bDate = new Date(b.uploadedAt);
    return sortNewest ? bDate - aDate : aDate - bDate;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-40">
        <Spinner size={24} className="text-accent" />
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Repository header + stats */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h2 className="text-3xl font-bold text-text-primary">Repository Overview</h2>
          <p className="text-base text-text-secondary mt-2">
            Manage and analyze your candidate resumes.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button size="sm" variant="secondary" icon={<Filter size={13} />}>
            Filter
          </Button>
          <Button
            size="sm"
            variant="secondary"
            icon={<ArrowUpDown size={13} />}
            onClick={() => setSortNewest(!sortNewest)}
          >
            Sort: {sortNewest ? 'Newest' : 'Oldest'}
          </Button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid gap-4 mb-8 md:grid-cols-3">
        <StatTile icon={Layers3} label="Total Resumes" value={total} subtitle="Documents in your repository" />
        <StatTile icon={FileCheck2} label="Analyzed" value={analyzed} subtitle="Parsed with skill intelligence" />
        <StatTile icon={Clock3} label="Pending" value={pending} subtitle="Waiting for extraction or review" />
      </div>

      {/* Grid */}
      {sorted.length === 0 ? (
        <EmptyState
          icon={<FileText size={22} />}
          title="No resumes yet"
          description="Upload your first PDF resume to get started."
        />
      ) : (
        <>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-2.5 h-2.5 rounded-full bg-accent shadow-glow" />
            <h3 className="text-lg font-bold text-text-primary">Recent Uploads</h3>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {sorted.map((resume) => (
              <ResumeCard
                key={resume._id}
                resume={resume}
                onAnalyze={(id) => {
                  selectResume(id);
                  navigate(`/analyze?resumeId=${id}`);
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ResumeList;
