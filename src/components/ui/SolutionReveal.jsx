import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function SolutionReveal({ solution }) {
  const [revealed, setRevealed] = useState(false);

  if (!solution) return null;

  return (
    <div style={{ margin: '0.75rem 0' }}>
      <button
        onClick={() => setRevealed(!revealed)}
        className="btn btn-secondary"
        style={{ fontSize: '0.8rem', marginBottom: revealed ? '0.75rem' : 0 }}
      >
        {revealed ? <EyeOff size={14} /> : <Eye size={14} />}
        {revealed ? 'Hide Solution' : 'Show Solution'}
      </button>
      {revealed && (
        <div
          className="animate-fade-in"
          style={{
            padding: '1rem 1.25rem',
            background: 'rgba(77, 168, 255, 0.05)',
            border: '1px solid rgba(77, 168, 255, 0.15)',
            borderRadius: 'var(--radius-default)',
            borderLeft: '3px solid var(--color-accent-blue)',
            fontSize: '0.875rem',
            lineHeight: 1.7,
            whiteSpace: 'pre-wrap',
            color: 'var(--color-text-primary)',
          }}
        >
          {solution}
        </div>
      )}
    </div>
  );
}
