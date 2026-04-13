import React from 'react';
import { Building2, ArrowRight } from 'lucide-react';

export default function FirmCard({ firm }) {
  return (
    <div className="card card-glow">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
        <div style={{
          width: 40,
          height: 40,
          borderRadius: 'var(--radius-default)',
          background: 'var(--color-accent-subtle)',
          border: '1px solid var(--color-accent-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Building2 size={20} style={{ color: 'var(--color-accent)' }} />
        </div>
        <div>
          <h3 style={{
            fontSize: '1rem',
            fontFamily: 'var(--font-body)',
            fontWeight: 700,
            color: '#fff',
          }}>
            {firm.name}
          </h3>
          <span style={{
            fontSize: '0.7rem',
            fontFamily: 'var(--font-mono)',
            color: 'var(--color-accent)',
          }}>
            {firm.type}
          </span>
        </div>
      </div>

      <p style={{
        fontSize: '0.825rem',
        color: 'var(--color-text-secondary)',
        lineHeight: 1.6,
        marginBottom: '0.75rem',
      }}>
        {firm.description}
      </p>

      <div style={{ marginBottom: '0.75rem' }}>
        <h4 style={{
          fontSize: '0.75rem',
          fontWeight: 600,
          color: 'var(--color-accent)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          marginBottom: '0.4rem',
          fontFamily: 'var(--font-mono)',
        }}>
          Interview Style
        </h4>
        <p style={{
          fontSize: '0.8rem',
          color: 'var(--color-text-secondary)',
          lineHeight: 1.5,
        }}>
          {firm.interviewStyle}
        </p>
      </div>

      <div style={{ marginBottom: '0.5rem' }}>
        <h4 style={{
          fontSize: '0.75rem',
          fontWeight: 600,
          color: 'var(--color-accent)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          marginBottom: '0.4rem',
          fontFamily: 'var(--font-mono)',
        }}>
          What They Look For
        </h4>
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {firm.lookingFor?.map((item, i) => (
            <li key={i} style={{
              fontSize: '0.8rem',
              color: 'var(--color-text-secondary)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
            }}>
              <ArrowRight size={12} style={{ color: 'var(--color-accent)' }} />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.75rem' }}>
        {firm.tags?.map((tag, i) => (
          <span key={i} style={{
            fontSize: '0.65rem',
            padding: '0.15rem 0.5rem',
            borderRadius: '3px',
            background: 'var(--color-accent-subtle)',
            color: 'var(--color-accent)',
            fontFamily: 'var(--font-mono)',
            border: '1px solid var(--color-accent-border)',
          }}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
