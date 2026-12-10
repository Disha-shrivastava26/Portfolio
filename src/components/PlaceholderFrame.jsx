import React from 'react';

export function PlaceholderFrame({ badge = 'Placeholder', title, note }) {
  return (
    <div className="placeholder-frame" role="img" aria-label={`${title}. ${note}`}>
      <div className="placeholder-frame__inner">
        <span className="placeholder-frame__badge">{badge}</span>
        <p className="placeholder-frame__title">{title}</p>
        {note && <p className="placeholder-frame__note">{note}</p>}
      </div>
    </div>
  );
}
