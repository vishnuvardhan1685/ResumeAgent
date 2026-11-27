import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Briefcase, Compass, Plus, ArrowRight, TrendingUp, Sparkles, Target } from 'lucide-react';
import useAuthStore from '../store/authStore';
import useResumeStore from '../store/resumeStore';
import useJobStore from '../store/jobStore';
import usePipelineStore from '../store/pipelineStore';

const QuickCard = ({ icon: Icon, title, description, action, to, accent = false }) => {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(to)}
      className={`premium-card rounded-2xl p-6 cursor-pointer hover-lift group
        ${accent ? 'gradient-border bg-accent/5' : ''}`}
    >
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 shadow-soft
        ${accent ? 'bg-primary text-white' : 'bg-white/[0.055] border border-border text-text-secondary'}`}>
        <Icon size={21} />
      </div>
      <p className="text-base font-bold text-text-primary mb-2">{title}</p>
      <p className="text-sm text-text-secondary leading-relaxed">{description}</p>
      <div className="flex items-center gap-1.5 mt-5 text-sm font-medium text-accent opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
        {action}
        <ArrowRight size={12} />
      </div>
    </div>
  );
};

const StatBadge = ({ icon: Icon, title, value, trend, subtitle }) => (
  <div className="premium-card rounded-2xl p-5 hover-lift">
    <div className="flex items-start justify-between gap-4">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.055] border border-border text-accent">
        <Icon size={20} />
      </div>
      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
        <TrendingUp size={12} />
        {trend}
      </span>
    </div>
    <div className="mt-5">
      <p className="text-sm font-medium text-text-secondary">{title}</p>
      <p className="mt-2 text-4xl font-bold text-text-primary">{value}</p>
      <p className="mt-2 text-xs text-text-muted">{subtitle}</p>
    </div>
  </div>
);

const DashboardPage = () => {
  const user = useAuthStore((s) => s.user);
  const resumes = useResumeStore((s) => s.resumes);
  const jobs = useJobStore((s) => s.jobs);
  const matchResult = usePipelineStore((s) => s.matchResult);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-fade-in">
      {/* Welcome */}
      <div className="flex items-end justify-between gap-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">
            {greeting()}{user?.name ? `, ${user.name.split(' ')[0]}` : ''}.
          </h1>
          <p className="text-base text-text-secondary mt-2">
            Your AI command center for resume analysis, job matching, and opportunity discovery.
          </p>
        </div>
        <div className="hidden rounded-2xl border border-border bg-white/[0.035] px-4 py-3 text-right md:block">
          <p className="text-xs font-mono uppercase tracking-widest text-text-muted">Workspace</p>
          <p className="mt-1 text-sm font-semibold text-text-primary">AgenticAI Platform</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatBadge icon={FileText} title="Resumes" value={resumes.length} trend="Ready" subtitle="Ready for parsing and matching" />
        <StatBadge icon={Briefcase} title="Job Profiles" value={jobs.length} trend="Saved" subtitle="Saved role targets in your workspace" />
        <StatBadge icon={Target} title="Last Score" value={matchResult ? `${Math.round(matchResult.overall_score)}%` : '—'} trend="Live" subtitle="Latest match intelligence result" />
      </div>

      {/* Quick actions */}
      <div>
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-glow">
            <Sparkles size={17} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-text-primary">Quick actions</h2>
            <p className="text-sm text-text-secondary">Move from source material to AI insight in a few clicks.</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <QuickCard
            icon={Plus}
            title="Run new analysis"
            description="Select a resume and job description to start the multi-agent pipeline."
            action="Go to Analyze"
            to="/analyze"
            accent
          />
          <QuickCard
            icon={FileText}
            title="Upload a resume"
            description="Add PDF resumes to your repository for extraction and matching."
            action="Go to Resumes"
            to="/resumes"
          />
          <QuickCard
            icon={Briefcase}
            title="Add a job description"
            description="Paste a job posting to save it for analysis and matching."
            action="Go to Jobs"
            to="/jobs"
          />
          <QuickCard
            icon={Compass}
            title="Discover opportunities"
            description="Let the AI scan Google Jobs and Internshala for roles that match your profile."
            action="Go to Discovery"
            to="/discover"
          />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
