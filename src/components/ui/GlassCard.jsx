import React from 'react';

export function GlassCard({ children, className = '', as: Component = 'div', ...props }) {
  return (
    <Component className={`glass-surface glass-card ${className}`.trim()} {...props}>
      {children}
    </Component>
  );
}
