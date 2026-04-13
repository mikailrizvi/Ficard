import React from 'react';

export default function DifficultyBadge({ difficulty }) {
  const colors = {
    easy: { bg: 'rgba(91, 141, 239, 0.12)', text: '#5B8DEF', border: 'rgba(91, 141, 239, 0.25)' },
    medium: { bg: 'rgba(167, 139, 250, 0.12)', text: '#A78BFA', border: 'rgba(167, 139, 250, 0.25)' },
    hard: { bg: 'rgba(239, 107, 107, 0.12)', text: '#EF6B6B', border: 'rgba(239, 107, 107, 0.25)' },
    foundations: { bg: 'rgba(91, 141, 239, 0.12)', text: '#5B8DEF', border: 'rgba(91, 141, 239, 0.25)' },
    core: { bg: 'rgba(167, 139, 250, 0.12)', text: '#A78BFA', border: 'rgba(167, 139, 250, 0.25)' },
    advanced: { bg: 'rgba(239, 107, 107, 0.12)', text: '#EF6B6B', border: 'rgba(239, 107, 107, 0.25)' },
  };

  const c = colors[difficulty] || colors.easy;

  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      padding: '0.2rem 0.6rem',
      fontSize: '0.7rem',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      borderRadius: '4px',
      background: c.bg,
      color: c.text,
      border: `1px solid ${c.border}`,
      fontFamily: 'var(--font-mono)',
    }}>
      {difficulty}
    </span>
  );
}
