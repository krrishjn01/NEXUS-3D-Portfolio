import React from 'react';

export function SectionHeading({ index, title, subtitle }) {
  return (
    <header className="section-heading">
      {index && (
        <span className="section-heading__index font-mono">
          {index} //
        </span>
      )}
      <h2 className="section-heading__title font-display">{title}</h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </header>
  );
}
