import React from 'react';

export function SectionHeader({ kicker, title, subtitle, titleId }) {
  return (
    <div className="section-header">
      <span className="section-header__kicker">{kicker}</span>
      <h2 id={titleId}>{title}</h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </div>
  );
}
