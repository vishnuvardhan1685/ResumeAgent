import React from 'react';

const Card = ({ children, className = '', hover = false, active = false, ...props }) => {
  return (
    <div
      className={`
        premium-card rounded-2xl transition-all duration-300 ease-out
        ${hover ? 'hover-lift hover:border-border-active cursor-pointer' : ''}
        ${active ? 'border-border-active bg-hover shadow-glow' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '' }) => (
  <div className={`px-6 py-5 border-b border-border ${className}`}>{children}</div>
);

export const CardBody = ({ children, className = '' }) => (
  <div className={`px-6 py-5 ${className}`}>{children}</div>
);

export default Card;
