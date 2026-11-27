import React from 'react';

const EmptyState = ({ icon, title, description, action }) => (
  <div className="premium-card flex flex-col items-center justify-center rounded-3xl py-20 px-8 text-center">
    {icon && (
      <div className="w-16 h-16 rounded-3xl bg-primary border border-white/10 flex items-center justify-center text-white mb-5 shadow-glow">
        {icon}
      </div>
    )}
    <p className="text-xl font-bold text-text-primary mb-2">{title}</p>
    {description && (
      <p className="text-sm text-text-secondary max-w-sm leading-relaxed">{description}</p>
    )}
    {action && <div className="mt-6">{action}</div>}
  </div>
);

export default EmptyState;
