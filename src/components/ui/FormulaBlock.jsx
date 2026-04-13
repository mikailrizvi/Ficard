import React from 'react';
import katex from 'katex';

export default function FormulaBlock({ formula, label, variables }) {
  if (!formula) return null;

  let html = '';
  try {
    html = katex.renderToString(formula, {
      throwOnError: false,
      displayMode: true,
    });
  } catch (e) {
    html = `<span style="color:#EF6B6B">Error rendering formula</span>`;
  }

  return (
    <div style={{
      margin: '1rem 0',
      padding: '1rem 1.25rem',
      background: 'rgba(91, 141, 239, 0.03)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-default)',
      borderLeft: '3px solid var(--color-accent)',
    }}>
      {label && (
        <div style={{
          fontSize: '0.75rem',
          fontWeight: 600,
          color: 'var(--color-accent)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          marginBottom: '0.5rem',
          fontFamily: 'var(--font-mono)',
        }}>
          {label}
        </div>
      )}
      <div
        dangerouslySetInnerHTML={{ __html: html }}
        style={{ overflowX: 'auto' }}
      />
      
      {variables && variables.length > 0 && (
        <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
            Variable Breakdown:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {variables.map((v, i) => {
              const symHtml = katex.renderToString(v.symbol, { throwOnError: false, displayMode: false });
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <div 
                    dangerouslySetInnerHTML={{ __html: symHtml }} 
                    style={{ color: 'var(--color-accent)', minWidth: '40px', textAlign: 'right' }} 
                  />
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.4 }}>
                    <span style={{ color: 'var(--color-border)', marginRight: '0.5rem' }}>—</span>
                    {v.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
