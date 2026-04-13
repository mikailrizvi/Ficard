import React, { useState, useMemo } from 'react';
import glossaryData from '../data/glossary.json';
import SearchBar from '../components/ui/SearchBar';
import FormulaBlock from '../components/ui/FormulaBlock';

export default function Glossary() {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!search) return glossaryData;
    const q = search.toLowerCase();
    return glossaryData.filter(
      g => g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q)
    );
  }, [search]);

  // Group by first letter
  const grouped = useMemo(() => {
    const groups = {};
    filtered.forEach(g => {
      const letter = g.term[0].toUpperCase();
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(g);
    });
    return groups;
  }, [filtered]);

  const letters = Object.keys(grouped).sort();

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div className="animate-fade-in-up">
        <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
          Glossary
        </h1>
        <p style={{
          fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '1.5rem',
        }}>
          A–Z reference of quantitative finance terms with definitions and formulas.
        </p>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <SearchBar placeholder="Search terms..." value={search} onChange={setSearch} />
      </div>

      {/* Letter navigation */}
      <div style={{
        display: 'flex', gap: '0.3rem', flexWrap: 'wrap', marginBottom: '2rem',
        padding: '0.75rem', background: 'var(--color-bg-card)', border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-default)',
      }}>
        {letters.map(l => (
          <a
            key={l}
            href={`#letter-${l}`}
            style={{
              padding: '0.25rem 0.5rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)',
              fontWeight: 700, color: 'var(--color-accent)',
              borderRadius: '4px', textDecoration: 'none',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--color-accent-subtle)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            {l}
          </a>
        ))}
      </div>

      {/* Glossary entries */}
      <div className="stagger-children">
        {letters.map(letter => (
          <div key={letter} id={`letter-${letter}`} style={{ marginBottom: '2rem' }}>
            <h2 style={{
              fontSize: '1.5rem', fontFamily: 'var(--font-display)',
              color: 'var(--color-accent)', marginBottom: '1rem',
              paddingBottom: '0.5rem', borderBottom: '1px solid var(--color-border)',
            }}>
              {letter}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {grouped[letter].map(entry => (
                <div key={entry.term} className="card" style={{ padding: '1.25rem' }}>
                  <h3 style={{
                    fontSize: '1rem', fontFamily: 'var(--font-body)', fontWeight: 700,
                    color: 'var(--color-text-primary)', marginBottom: '0.4rem',
                  }}>
                    {entry.term}
                  </h3>
                  <p style={{
                    fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.6,
                    marginBottom: entry.formula ? '0.75rem' : '0.5rem',
                  }}>
                    {entry.definition}
                  </p>
                  {entry.formula && <FormulaBlock formula={entry.formula} />}
                  {entry.relatedTerms?.length > 0 && (
                    <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                      <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}>
                        Related:
                      </span>
                      {entry.relatedTerms.map((rt, i) => (
                        <span key={i} style={{
                          fontSize: '0.68rem', padding: '0.1rem 0.4rem', borderRadius: '3px',
                          background: 'var(--color-accent-subtle)', color: 'var(--color-accent)',
                          fontFamily: 'var(--font-mono)',
                        }}>
                          {rt}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
          No terms match "{search}".
        </div>
      )}
    </div>
  );
}
