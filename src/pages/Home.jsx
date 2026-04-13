import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Dumbbell, MessageSquare, TrendingUp, Target, Sparkles, GraduationCap, Layers } from 'lucide-react';
import topics from '../data/topics.json';
import problems from '../data/problems.json';

const tickerTerms = [
  'Sharpe Ratio', 'Itô\'s Lemma', 'Black-Scholes', 'Monte Carlo',
  'Delta Hedging', 'Brownian Motion', 'Put-Call Parity', 'CAPM',
  'GARCH', 'Eigenvalues', 'Bayes\' Theorem', 'Risk-Neutral',
  'Martingale', 'VaR', 'Convexity', 'Stochastic Calculus',
];

function AnimatedNumber({ value, duration = 1200 }) {
  const ref = useRef(null);
  useEffect(() => {
    let start = 0;
    const end = parseInt(value);
    const startTime = performance.now();
    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * end);
      if (ref.current) ref.current.textContent = current;
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [value, duration]);
  return <span ref={ref}>0</span>;
}

export default function Home({ progress }) {
  const navigate = useNavigate();
  const [teaserInput, setTeaserInput] = useState('');
  const [teaserMsg, setTeaserMsg] = useState('');
  const [streak, setStreak] = useState(3);

  const handleCheckTeaser = () => {
    if (teaserInput.trim() === '9.6') {
      setTeaserMsg('Correct! 48 non-aces divided by 5 gaps = 9.6');
      setStreak(4);
    } else {
      setTeaserMsg('Incorrect. Hint: Think carefully about the spaces between the 4 aces.');
    }
  };

  const features = [
    {
      icon: BookOpen,
      title: 'Learn the Fundamentals',
      desc: 'Start from scratch — every concept is explained in plain English with real examples before diving into formulas.',
      action: () => navigate('/learn'),
      label: 'Start Learning',
    },
    {
      icon: Dumbbell,
      title: 'Practice Problems',
      desc: 'Work through problems organized by difficulty. Get hints when you\'re stuck, then check the full solution.',
      action: () => navigate('/practice'),
      label: 'Try Problems',
    },
    {
      icon: MessageSquare,
      title: 'Interview Prep',
      desc: 'See what Jane Street, Citadel, and Two Sigma actually ask — with answers you can study from.',
      action: () => navigate('/interviews'),
      label: 'Start Prepping',
    },
  ];

  const stats = [
    { value: topics.length, label: 'Topic Areas', suffix: '' },
    { value: problems.length * 10, label: 'Practice Problems', suffix: '+' },
    { value: 50, label: 'Interview Questions', suffix: '+' },
  ];

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* Ticker */}
      <div style={{
        overflow: 'hidden',
        borderBottom: '1px solid var(--color-border)',
        paddingBottom: '0.75rem',
        marginBottom: '3rem',
      }}>
        <div className="animate-ticker" style={{
          display: 'flex',
          gap: '2rem',
          whiteSpace: 'nowrap',
          width: 'max-content',
        }}>
          {[...tickerTerms, ...tickerTerms].map((term, i) => (
            <span key={i} style={{
              fontSize: '0.75rem',
              fontFamily: 'var(--font-mono)',
              color: 'var(--color-text-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}>
              <span style={{ color: 'var(--color-accent)', fontSize: '0.4rem' }}>●</span>
              {term}
            </span>
          ))}
        </div>
      </div>

      {/* Hero */}
      <div className="animate-fade-in-up" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <h1 style={{
          fontSize: 'clamp(3rem, 7vw, 5rem)',
          fontFamily: 'var(--font-display)',
          color: 'var(--color-text-primary)',
          lineHeight: 1,
          marginBottom: '1.25rem',
          letterSpacing: '-0.03em',
        }}>
          Ficard
        </h1>

        <p style={{
          fontSize: '1.1rem',
          color: 'var(--color-text-secondary)',
          maxWidth: '520px',
          margin: '0 auto 0.75rem',
          lineHeight: 1.6,
        }}>
          Learn quantitative finance from the ground up.
        </p>

        <p style={{
          fontSize: '0.85rem',
          color: 'var(--color-text-muted)',
          maxWidth: '480px',
          margin: '0 auto 2.25rem',
          lineHeight: 1.6,
        }}>
          No prerequisites. Start with "what is probability?" and work your way up
          to stochastic calculus and options pricing — one concept at a time.
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => navigate('/learn/probability')} style={{ fontSize: '0.95rem', padding: '0.75rem 1.5rem' }}>
            <GraduationCap size={16} /> Start from the Basics
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/practice')} style={{ fontSize: '0.95rem', padding: '0.75rem 1.5rem' }}>
            Jump to Practice
          </button>
        </div>
      </div>

      {/* Daily Teaser */}
      <div className="animate-fade-in card" style={{
        padding: '1.5rem 2rem',
        marginBottom: '3rem',
        borderLeft: '4px solid var(--color-accent)',
        display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap'
      }}>
        <div style={{ flex: 1, minWidth: '250px' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem', color: 'var(--color-text-primary)', marginBottom: '0.5rem' }}>
            <Sparkles size={18} color="var(--color-accent)" /> Daily Quant Teaser
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: '0.75rem' }}>
            A standard 52-card deck is shuffled. What is the expected number of cards you must draw before seeing the first Ace?
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <input 
              type="text" 
              placeholder="Your answer..." 
              value={teaserInput}
              onChange={(e) => setTeaserInput(e.target.value)}
              style={{
                background: 'var(--color-bg-secondary)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)',
                padding: '0.4rem 0.75rem', borderRadius: '4px', fontSize: '0.8rem', outline: 'none'
              }} 
            />
            <button className="btn btn-primary" onClick={handleCheckTeaser} style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }}>Check</button>
            {teaserMsg && (
              <span style={{ fontSize: '0.8rem', color: teaserMsg.startsWith('Correct') ? '#10B981' : '#EF6B6B' }}>
                {teaserMsg}
              </span>
            )}
          </div>
        </div>
        <div style={{ 
          background: 'var(--color-bg-secondary)', border: '1px solid var(--color-border)', 
          padding: '1rem', borderRadius: 'var(--radius-default)', textAlign: 'center', minWidth: '120px'
        }}>
          <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', letterSpacing: '1px' }}>Current Streak</div>
          <div style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', color: 'var(--color-text-primary)', margin: '0.25rem 0' }}>
            🔥 {streak}
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--color-accent)' }}>Keep it up!</div>
        </div>
      </div>

      {/* How it works */}
      <div className="animate-fade-in" style={{
        display: 'flex',
        gap: '1.5rem',
        justifyContent: 'center',
        flexWrap: 'wrap',
        marginBottom: '3rem',
        padding: '1.25rem',
        background: 'var(--color-bg-card)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
      }}>
        {[
          { step: '01', text: 'Read the concept in plain English' },
          { step: '02', text: 'See the formula + a worked example' },
          { step: '03', text: 'Try problems with hints & solutions' },
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{
              fontSize: '0.7rem',
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              color: 'var(--color-accent)',
              background: 'var(--color-accent-subtle)',
              padding: '0.3rem 0.5rem',
              borderRadius: '6px',
              border: '1px solid var(--color-accent-border)',
            }}>
              {item.step}
            </span>
            <span style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
              {item.text}
            </span>
            {i < 2 && (
              <ArrowRight size={14} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
            )}
          </div>
        ))}
      </div>

      {/* Progress Banner */}
      {(progress.completedProblems.length > 0 || progress.visitedTopics.length > 0) && (
        <div className="animate-fade-in" style={{
          padding: '1rem 1.5rem',
          background: 'var(--color-bg-card)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-default)',
          marginBottom: '2.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '2rem',
          flexWrap: 'wrap',
          fontSize: '0.85rem',
          fontFamily: 'var(--font-mono)',
          color: 'var(--color-text-secondary)',
        }}>
          <span>
            <Target size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6, color: 'var(--color-accent)' }} />
            {progress.visitedTopics.length}/{topics.length} topics covered
          </span>
          <span style={{ color: 'var(--color-border)' }}>|</span>
          <span>
            <TrendingUp size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6, color: 'var(--color-accent)' }} />
            {progress.completedProblems.length}/{problems.length} problems solved
          </span>
        </div>
      )}

      {/* Feature Cards */}
      <div className="stagger-children" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1rem',
        marginBottom: '3rem',
      }}>
        {features.map((f, i) => (
          <div
            key={i}
            className="card card-glow"
            onClick={f.action}
            style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
          >
            <div style={{
              width: 42, height: 42, borderRadius: 'var(--radius-default)',
              background: 'var(--color-accent-subtle)',
              border: '1px solid var(--color-accent-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '0.75rem',
            }}>
              <f.icon size={20} style={{ color: 'var(--color-accent)' }} />
            </div>
            <h3 style={{
              fontSize: '1.1rem', fontFamily: 'var(--font-display)',
              color: 'var(--color-text-primary)', marginBottom: '0.5rem',
            }}>
              {f.title}
            </h3>
            <p style={{
              fontSize: '0.82rem', color: 'var(--color-text-secondary)', lineHeight: 1.5,
              marginBottom: '1rem',
            }}>
              {f.desc}
            </p>
            <span style={{
              fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-accent)',
              display: 'flex', alignItems: 'center', gap: '0.35rem',
            }}>
              {f.label} <ArrowRight size={14} />
            </span>
          </div>
        ))}
      </div>

      {/* Difficulty progression explainer */}
      <div className="animate-fade-in" style={{
        padding: '1.5rem',
        background: 'var(--color-bg-card)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        marginBottom: '3rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <Layers size={18} style={{ color: 'var(--color-accent)' }} />
          <h3 style={{ fontSize: '1rem', fontFamily: 'var(--font-body)', fontWeight: 600, color: 'var(--color-text-primary)' }}>
            Topics are organized by difficulty
          </h3>
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>
          Every topic starts with the basics — plain-English definitions and intuition — then builds up to formulas, worked examples, and advanced material. You'll never be dropped into something without context.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {['Foundations', 'Core Concepts', 'Advanced'].map((level, i) => (
            <span key={i} style={{
              fontSize: '0.75rem',
              fontFamily: 'var(--font-mono)',
              padding: '0.35rem 0.75rem',
              borderRadius: '6px',
              background: i === 0 ? 'rgba(91,141,239,0.1)' : i === 1 ? 'rgba(167,139,250,0.1)' : 'rgba(239,107,107,0.1)',
              color: i === 0 ? '#5B8DEF' : i === 1 ? '#A78BFA' : '#EF6B6B',
              border: `1px solid ${i === 0 ? 'rgba(91,141,239,0.2)' : i === 1 ? 'rgba(167,139,250,0.2)' : 'rgba(239,107,107,0.2)'}`,
            }}>
              {level}
            </span>
          ))}
        </div>
      </div>

      {/* Stats Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '3rem',
        flexWrap: 'wrap',
        padding: '1.5rem',
        background: 'var(--color-bg-card)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
      }}>
        {stats.map((stat, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '2rem',
              fontFamily: 'var(--font-display)',
              color: '#fff',
              lineHeight: 1,
              marginBottom: '0.3rem',
            }}>
              <AnimatedNumber value={stat.value} />{stat.suffix}
            </div>
            <div style={{
              fontSize: '0.75rem',
              fontFamily: 'var(--font-mono)',
              color: 'var(--color-text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
