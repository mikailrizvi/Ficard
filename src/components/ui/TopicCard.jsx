import React from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';

export default function TopicCard({ topic, visited, index }) {
  const navigate = useNavigate();
  const IconComponent = Icons[topic.icon] || Icons.BookOpen;

  return (
    <div
      onClick={() => navigate(`/learn/${topic.id}`)}
      className="card card-glow"
      style={{
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        animationDelay: `${index * 0.05}s`,
      }}
    >
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '120px',
        height: '120px',
        background: 'radial-gradient(circle at top right, rgba(91,141,239,0.05), transparent)',
        pointerEvents: 'none',
      }} />

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
        <div style={{
          width: 44,
          height: 44,
          borderRadius: 'var(--radius-default)',
          background: 'var(--color-accent-subtle)',
          border: '1px solid var(--color-accent-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}>
          <IconComponent size={20} style={{ color: 'var(--color-accent)' }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{
            fontSize: '1rem',
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            color: '#fff',
            marginBottom: '0.35rem',
          }}>
            {topic.title}
          </h3>
          <p style={{
            fontSize: '0.8rem',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.5,
            marginBottom: '0.75rem',
          }}>
            {topic.description}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{
              fontSize: '0.7rem',
              fontFamily: 'var(--font-mono)',
              color: 'var(--color-text-muted)',
            }}>
              {topic.subtopics?.length || 0} subtopics
            </span>
            {topic.subtopics?.some(s => s.level) && (
              <span style={{
                fontSize: '0.6rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--color-accent)',
                background: 'var(--color-accent-subtle)',
                padding: '0.1rem 0.35rem',
                borderRadius: '3px',
                border: '1px solid var(--color-accent-border)',
              }}>
                PROGRESSIVE
              </span>
            )}
            {visited && (
              <span style={{
                fontSize: '0.65rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--color-accent)',
                background: 'var(--color-accent-subtle)',
                padding: '0.15rem 0.4rem',
                borderRadius: '3px',
              }}>
                VISITED
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
