import React, { useState } from 'react';
import { Clock, Bookmark, BookmarkCheck, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import DifficultyBadge from './DifficultyBadge';
import HintReveal from './HintReveal';
import SolutionReveal from './SolutionReveal';

export default function ProblemCard({ problem, isCompleted, isBookmarked, onToggleComplete, onToggleBookmark }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="card" style={{
      borderColor: isCompleted ? 'rgba(91,141,239,0.25)' : undefined,
      background: isCompleted ? 'rgba(91,141,239,0.03)' : undefined,
    }}>
      {/* Header */}
      <div
        onClick={() => setExpanded(!expanded)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          gap: '0.75rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: 0 }}>
          {isCompleted && <CheckCircle2 size={18} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />}
          <div style={{ flex: 1, minWidth: 0 }}>
            <h4 style={{
              fontSize: '0.95rem',
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              color: '#fff',
              marginBottom: '0.3rem',
            }}>
              {problem.title}
            </h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <DifficultyBadge difficulty={problem.difficulty} />
              <span style={{
                fontSize: '0.7rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--color-text-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}>
                <Clock size={12} /> {problem.estimatedMinutes} min
              </span>
              {problem.tags?.slice(0, 3).map((tag, i) => (
                <span key={i} style={{
                  fontSize: '0.65rem',
                  padding: '0.1rem 0.4rem',
                  borderRadius: '3px',
                  background: 'var(--color-accent-subtle)',
                  color: 'var(--color-accent)',
                  fontFamily: 'var(--font-mono)',
                }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
          <button
            onClick={(e) => { e.stopPropagation(); onToggleBookmark?.(); }}
            className="btn-ghost"
            style={{ padding: '0.35rem', borderRadius: '6px', cursor: 'pointer', background: 'none', border: 'none' }}
          >
            {isBookmarked
              ? <BookmarkCheck size={16} style={{ color: 'var(--color-accent)' }} />
              : <Bookmark size={16} style={{ color: 'var(--color-text-muted)' }} />
            }
          </button>
          {expanded ? <ChevronUp size={18} style={{ color: 'var(--color-text-muted)' }} /> : <ChevronDown size={18} style={{ color: 'var(--color-text-muted)' }} />}
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div className="animate-fade-in" style={{ marginTop: '1rem', borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
          <p style={{
            fontSize: '0.9rem',
            lineHeight: 1.7,
            color: 'var(--color-text-primary)',
            marginBottom: '0.75rem',
          }}>
            {problem.statement}
          </p>

          <HintReveal hints={problem.hints} />
          <SolutionReveal solution={problem.solution} />

          <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.8rem',
              color: 'var(--color-text-secondary)',
              cursor: 'pointer',
              userSelect: 'none',
            }}>
              <input
                type="checkbox"
                checked={isCompleted}
                onChange={() => onToggleComplete?.()}
                style={{
                  width: 16,
                  height: 16,
                  accentColor: '#5B8DEF',
                  cursor: 'pointer',
                }}
              />
              Mark as done
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
