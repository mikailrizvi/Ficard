import React, { useState } from 'react';
import { ChevronDown, Lightbulb } from 'lucide-react';

export default function HintReveal({ hints }) {
  const [revealedCount, setRevealedCount] = useState(0);

  if (!hints || hints.length === 0) return null;

  return (
    <div style={{ margin: '0.75rem 0' }}>
      {hints.slice(0, revealedCount).map((hint, i) => (
        <div
          key={i}
          className="animate-fade-in"
          style={{
            display: 'flex',
            gap: '0.5rem',
            alignItems: 'flex-start',
            padding: '0.75rem 1rem',
            marginBottom: '0.5rem',
            background: 'rgba(167, 139, 250, 0.06)',
            border: '1px solid rgba(167, 139, 250, 0.15)',
            borderRadius: 'var(--radius-default)',
            fontSize: '0.875rem',
            color: 'var(--color-text-primary)',
          }}
        >
          <Lightbulb size={16} style={{ color: '#A78BFA', flexShrink: 0, marginTop: 2 }} />
          <span>{hint}</span>
        </div>
      ))}
      {revealedCount < hints.length && (
        <button
          onClick={() => setRevealedCount(prev => prev + 1)}
          className="btn btn-ghost"
          style={{ fontSize: '0.8rem', gap: '0.35rem' }}
        >
          <Lightbulb size={14} />
          Reveal Hint {revealedCount + 1} of {hints.length}
          <ChevronDown size={14} />
        </button>
      )}
    </div>
  );
}
