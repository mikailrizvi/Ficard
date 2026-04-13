import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Settings, Clock, Target } from 'lucide-react';

const OPERATIONS = [
  { id: 'addition', label: '+ Addition', generate: () => { const a=rand(2, 100), b=rand(2, 100); return { q: `${a} + ${b}`, a: a+b }; } },
  { id: 'subtraction', label: '- Subtraction', generate: () => { const a=rand(10, 100), b=rand(2, a); return { q: `${a} - ${b}`, a: a-b }; } },
  { id: 'multiplication', label: '× Multiplication', generate: () => { const a=rand(2, 20), b=rand(2, 20); return { q: `${a} × ${b}`, a: a*b }; } },
  { id: 'division', label: '÷ Division', generate: () => { const b=rand(2, 20), a=b*rand(2, 20); return { q: `${a} ÷ ${b}`, a: a/b }; } },
];

const DURATIONS = [
  { id: 60, label: '1 Min' },
  { id: 120, label: '2 Mins' },
  { id: 300, label: '5 Mins' },
];

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function MentalMath() {
  const [gameState, setGameState] = useState('setup'); // setup, playing, finished
  const [selectedOps, setSelectedOps] = useState(['addition', 'subtraction', 'multiplication']);
  const [duration, setDuration] = useState(120);
  
  const [timeLeft, setTimeLeft] = useState(0);
  const [score, setScore] = useState(0);
  const [currentProblem, setCurrentProblem] = useState(null);
  const [inputVal, setInputVal] = useState('');
  
  const inputRef = useRef(null);

  const startGame = () => {
    setScore(0);
    setTimeLeft(duration);
    setGameState('playing');
    nextProblem();
  };

  const nextProblem = () => {
    // Pick random operation from selected
    const activeOps = OPERATIONS.filter(op => selectedOps.includes(op.id));
    const randomOp = activeOps[Math.floor(Math.random() * activeOps.length)];
    setCurrentProblem(randomOp.generate());
    setInputVal('');
  };

  useEffect(() => {
    let timer;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      if (inputRef.current) inputRef.current.focus();
    } else if (gameState === 'playing' && timeLeft === 0) {
      setGameState('finished');
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  // Auto-check answer when input changes
  const handleInputChange = (e) => {
    const val = e.target.value;
    setInputVal(val);
    if (currentProblem && val.trim() === currentProblem.a.toString()) {
      setScore(prev => prev + 1);
      nextProblem();
    }
  };

  const toggleOp = (id) => {
    setSelectedOps(prev => 
      prev.includes(id) && prev.length > 1 ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div className="animate-fade-in-up">
        <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
          Mental Math Trainer
        </h1>
        <p style={{
          fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '2rem',
        }}>
          High-speed arithmetic practice for quant trading interviews. 
        </p>
      </div>

      {gameState === 'setup' && (
        <div className="card animate-fade-in" style={{ padding: '2rem' }}>
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Settings size={18} color="var(--color-accent)"/> Operations
            </h3>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {OPERATIONS.map(op => (
                <button
                  key={op.id}
                  onClick={() => toggleOp(op.id)}
                  style={{
                    padding: '0.5rem 1rem', borderRadius: '6px', border: '1px solid var(--color-border)',
                    background: selectedOps.includes(op.id) ? 'var(--color-accent-subtle)' : 'var(--color-bg-secondary)',
                    color: selectedOps.includes(op.id) ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                    fontFamily: 'var(--font-body)', fontSize: '0.85rem', cursor: 'pointer', transition: 'all 0.2s',
                    borderColor: selectedOps.includes(op.id) ? 'var(--color-accent-border)' : 'var(--color-border)'
                  }}
                >
                  {op.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '2.5rem' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={18} color="var(--color-accent)"/> Duration
            </h3>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {DURATIONS.map(d => (
                <button
                  key={d.id}
                  onClick={() => setDuration(d.id)}
                  style={{
                    padding: '0.5rem 1rem', borderRadius: '6px', border: '1px solid var(--color-border)',
                    background: duration === d.id ? 'var(--color-accent-subtle)' : 'var(--color-bg-secondary)',
                    color: duration === d.id ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                    fontFamily: 'var(--font-body)', fontSize: '0.85rem', cursor: 'pointer', transition: 'all 0.2s',
                    borderColor: duration === d.id ? 'var(--color-accent-border)' : 'var(--color-border)'
                  }}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <button className="btn btn-primary" onClick={startGame} style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '0.8rem' }}>
            <Play size={18} /> Start Training
          </button>
        </div>
      )}

      {gameState === 'playing' && (
        <div className="card animate-fade-in" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3rem', fontFamily: 'var(--font-mono)' }}>
            <div style={{ fontSize: '1.25rem', color: timeLeft <= 10 ? 'var(--color-difficulty-hard)' : 'var(--color-text-secondary)' }}>
              {formatTime(timeLeft)}
            </div>
            <div style={{ fontSize: '1.25rem', color: 'var(--color-accent)' }}>
              Score: {score}
            </div>
          </div>

          <div style={{ fontSize: '4rem', fontFamily: 'var(--font-display)', marginBottom: '2rem', letterSpacing: '2px' }}>
            {currentProblem?.q} =
          </div>

          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={handleInputChange}
            placeholder="..."
            style={{
              width: '150px',
              fontSize: '3rem',
              textAlign: 'center',
              background: 'transparent',
              border: 'none',
              borderBottom: '2px solid var(--color-border)',
              color: 'var(--color-text-primary)',
              fontFamily: 'var(--font-mono)',
              outline: 'none',
              padding: '0.5rem',
            }}
            onBlur={() => inputRef.current?.focus()} // Keep focus
            autoFocus
          />
        </div>
      )}

      {gameState === 'finished' && (
        <div className="card animate-fade-in" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
          <Target size={48} color="var(--color-accent)" style={{ margin: '0 auto 1.5rem auto' }} />
          <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
            Time's Up!
          </h2>
          <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
            You solved <strong style={{color:'var(--color-text-primary)'}}>{score}</strong> problems in {duration / 60} minutes.
          </p>
          
          <div style={{ 
            display: 'inline-block', background: 'var(--color-bg-secondary)', padding: '1.5rem', 
            borderRadius: 'var(--radius-lg)', marginBottom: '2.5rem', border: '1px solid var(--color-border)'
          }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>
              Speed
            </div>
            <div style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)', color: 'var(--color-accent)' }}>
              {(score / (duration / 60)).toFixed(1)} <span style={{fontSize:'1rem', color:'var(--color-text-muted)'}}>WPM</span>
            </div>
          </div>

          <button className="btn btn-primary" onClick={() => setGameState('setup')} style={{ width: '100%', justifyContent: 'center' }}>
            <RotateCcw size={18} /> Play Again
          </button>
        </div>
      )}
    </div>
  );
}
