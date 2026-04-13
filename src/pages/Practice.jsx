import React, { useState, useMemo } from 'react';
import problems from '../data/problems.json';
import ProblemCard from '../components/ui/ProblemCard';
import SearchBar from '../components/ui/SearchBar';

const categories = ['all', ...new Set(problems.map(p => p.category))];
const difficulties = ['all', 'easy', 'medium', 'hard'];

export default function Practice({ progress, onToggleProblem, onToggleBookmark }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [difficulty, setDifficulty] = useState('all');

  const filtered = useMemo(() => {
    return problems.filter(p => {
      if (category !== 'all' && p.category !== category) return false;
      if (difficulty !== 'all' && p.difficulty !== difficulty) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.statement.toLowerCase().includes(q) ||
          p.tags?.some(t => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [search, category, difficulty]);

  const tabStyle = (isActive) => ({
    padding: '0.4rem 0.8rem',
    borderRadius: '6px',
    border: 'none',
    fontSize: '0.78rem',
    fontFamily: 'var(--font-body)',
    fontWeight: isActive ? 600 : 400,
    cursor: 'pointer',
    background: isActive ? 'var(--color-accent-subtle)' : 'var(--color-bg-card)',
    color: isActive ? 'var(--color-accent)' : 'var(--color-text-secondary)',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: isActive ? 'var(--color-accent-border)' : 'var(--color-border)',
    transition: 'all 0.2s',
    textTransform: 'capitalize',
  });

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div className="animate-fade-in-up">
        <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
          Practice
        </h1>
        <p style={{
          fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '1.5rem',
        }}>
          Sharpen your skills with interview-style problems. Expand any problem for hints and step-by-step solutions.
        </p>
      </div>

      {/* Filters */}
      <div className="animate-fade-in" style={{
        display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem',
        padding: '1.25rem', background: 'var(--color-bg-card)', border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-default)',
      }}>
        <SearchBar placeholder="Search problems..." value={search} onChange={setSearch} />

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)', marginRight: '0.25rem' }}>
            Topic:
          </span>
          {categories.map(c => (
            <button key={c} onClick={() => setCategory(c)} style={tabStyle(category === c)}>
              {c === 'all' ? 'All' : c.replace('-', ' ')}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)', marginRight: '0.25rem' }}>
            Difficulty:
          </span>
          {difficulties.map(d => (
            <button key={d} onClick={() => setDifficulty(d)} style={tabStyle(difficulty === d)}>
              {d === 'all' ? 'All' : d}
            </button>
          ))}
        </div>

        <div style={{
          fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)',
        }}>
          {filtered.length} problem{filtered.length !== 1 ? 's' : ''} found
          {progress.completedProblems.length > 0 && ` · ${progress.completedProblems.length} completed`}
        </div>
      </div>

      {/* Problem List */}
      <div className="stagger-children" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {filtered.map(problem => (
          <ProblemCard
            key={problem.id}
            problem={problem}
            isCompleted={progress.completedProblems.includes(problem.id)}
            isBookmarked={progress.bookmarkedProblems.includes(problem.id)}
            onToggleComplete={() => onToggleProblem(problem.id)}
            onToggleBookmark={() => onToggleBookmark(problem.id)}
          />
        ))}
        {filtered.length === 0 && (
          <div style={{
            textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)',
            fontSize: '0.9rem',
          }}>
            No problems match your filters. Try adjusting your search.
          </div>
        )}
      </div>
    </div>
  );
}
