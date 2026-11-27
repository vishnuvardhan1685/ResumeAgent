import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  FileText, Briefcase, BarChart2, ClipboardList,
  Compass, Settings, HelpCircle, Plus, Bot,
} from 'lucide-react';
import useAuthStore from '../../store/authStore';

const NAV_ITEMS = [
  { to: '/resumes',      icon: FileText,      label: 'Resumes' },
  { to: '/jobs',         icon: Briefcase,     label: 'Jobs' },
  { to: '/analyze',      icon: BarChart2,     label: 'Analyze' },
  { to: '/match-report', icon: ClipboardList, label: 'Match Report' },
  { to: '/discover',     icon: Compass,       label: 'Job Discovery' },
];

const BOTTOM_ITEMS = [
  { to: '/settings', icon: Settings,    label: 'Settings' },
  { to: '/support',  icon: HelpCircle,  label: 'Support' },
];

const NavItem = ({ to, icon: Icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `relative flex items-center gap-3 px-3.5 py-3 rounded-2xl text-sm transition-all duration-300 ease-out mb-1 group border overflow-hidden
      ${isActive
        ? 'bg-primary text-text-primary border-white/10 shadow-glow'
        : 'text-text-secondary hover:bg-white/[0.055] hover:text-text-primary border-transparent hover:translate-x-1'
      }`
    }
  >
    {({ isActive }) => (
      <>
        {isActive && (
          <span className="absolute left-0 top-1/2 h-7 w-1 -translate-y-1/2 rounded-r-full bg-white shadow-[0_0_18px_rgba(255,255,255,.8)]" />
        )}
        <span className={`flex h-8 w-8 items-center justify-center rounded-xl transition-all duration-300
          ${isActive ? 'bg-white/15 text-white' : 'bg-white/[0.035] text-text-muted group-hover:bg-white/[0.07] group-hover:text-text-primary'}`}
        >
          <Icon size={16} />
        </span>
        <span className="font-medium">{label}</span>
      </>
    )}
  </NavLink>
);

const Sidebar = () => {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  return (
    <aside className="w-[260px] shrink-0 h-screen flex flex-col glass-panel border-r border-border">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6 border-b border-border">
        <div className="flex items-center justify-center border w-11 h-11 rounded-2xl bg-primary border-white/10 shadow-glow">
          <Bot size={20} className="text-white" />
        </div>
        <div>
          <p className="text-base font-bold tracking-tight text-text-primary">AgenticAI</p>
          <p className="font-mono tracking-widest uppercase text-2xs text-text-muted mt-0.5">
            Resume Analysis v2.4
          </p>
        </div>
      </div>

      {/* New Analysis CTA */}
      <div className="px-4 pt-5 pb-3">
        <button
          onClick={() => navigate('/analyze')}
          className="flex items-center justify-center w-full gap-2 px-4 py-3 text-sm font-semibold text-white transition-all duration-300 ease-out rounded-2xl gradient-primary shadow-lg shadow-accent/25 hover:-translate-y-0.5 hover:shadow-glow"
        >
          <Plus size={15} />
          New Analysis
        </button>
      </div>

      {/* Primary nav */}
      <nav className="flex-1 px-3 py-3 overflow-y-auto">
        {NAV_ITEMS.map((item) => <NavItem key={item.to} {...item} />)}
      </nav>

      {/* Bottom: settings + support + user strip */}
      <div className="px-3 py-4 border-t border-border">
        {BOTTOM_ITEMS.map((item) => <NavItem key={item.to} {...item} />)}

        {user && (
          <div className="flex items-center gap-3 px-3.5 py-3 mt-3 border rounded-2xl border-border bg-white/[0.035]">
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="rounded-full w-9 h-9 shrink-0 ring-2 ring-white/10" />
            ) : (
              <div className="flex items-center justify-center text-xs font-bold border rounded-full w-9 h-9 bg-accent/20 border-accent/30 text-accent shrink-0">
                {user.name?.[0]?.toUpperCase() ?? 'U'}
              </div>
            )}
            <div className="overflow-hidden">
              <p className="text-xs font-medium truncate text-text-primary">{user.name}</p>
              <p className="truncate text-2xs text-text-muted">{user.email}</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
