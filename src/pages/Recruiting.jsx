import React, { useState, useEffect } from 'react';
import recruiters from '../data/recruiters.json';
import { Briefcase, ChevronRight, Calendar, Building, ChevronLeft } from 'lucide-react';

const STAGES = [
  { id: 'wishlist', label: 'Wishlist', color: 'var(--color-text-muted)' },
  { id: 'applied', label: 'Applied', color: 'var(--color-accent)' },
  { id: 'oa', label: 'Online Assessment', color: 'var(--color-difficulty-medium)' },
  { id: 'interview', label: 'Interviews', color: '#F5A623' },
  { id: 'offer', label: 'Offer', color: '#10B981' },
];

export default function Recruiting() {
  const [pipeline, setPipeline] = useState(() => {
    const saved = localStorage.getItem('ficard_recruiting');
    if (saved) return JSON.parse(saved);
    
    // Seed initial state
    const initial = {};
    recruiters.forEach(r => {
      initial[r.id] = 'wishlist';
    });
    return initial;
  });

  useEffect(() => {
    localStorage.setItem('ficard_recruiting', JSON.stringify(pipeline));
  }, [pipeline]);

  const moveFirm = (id, direction) => {
    setPipeline(prev => {
      const currentStage = prev[id];
      const currentIndex = STAGES.findIndex(s => s.id === currentStage);
      const newIndex = currentIndex + direction;
      
      if (newIndex >= 0 && newIndex < STAGES.length) {
        return { ...prev, [id]: STAGES[newIndex].id };
      }
      return prev;
    });
  };

  return (
    <div style={{ padding: '2rem 1.5rem', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div className="animate-fade-in-up" style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
          Recruiting Pipeline
        </h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          Track your applications across top quant firms without checking spreadsheets.
        </p>
      </div>

      <div className="animate-fade-in" style={{ display: 'flex', gap: '1rem', flex: 1, overflowX: 'auto', paddingBottom: '1rem' }}>
        {STAGES.map((stage) => {
          const stageFirms = recruiters.filter(r => pipeline[r.id] === stage.id);
          
          return (
            <div key={stage.id} style={{ 
              flex: '1 0 300px', 
              background: 'var(--color-bg-secondary)', 
              borderRadius: 'var(--radius-default)', 
              border: '1px solid var(--color-border)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}>
              <div style={{ 
                padding: '1rem', borderBottom: '1px solid var(--color-border)', 
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: stage.color }}></div>
                  <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                    {stage.label}
                  </h3>
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', background: 'var(--color-bg-card)', padding: '0.1rem 0.5rem', borderRadius: '4px' }}>
                  {stageFirms.length}
                </span>
              </div>

              <div style={{ padding: '1rem', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {stageFirms.map(firm => (
                  <div key={firm.id} className="card" style={{ padding: '1rem' }}>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '0.2rem' }}>
                      {firm.name}
                    </h4>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '0.75rem' }}>
                      {firm.role}
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', fontSize: '0.75rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Building size={12} /> {firm.type}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Calendar size={12} /> {firm.openDate}
                      </span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--color-border)', paddingTop: '0.75rem' }}>
                      <button 
                        className="btn btn-ghost" 
                        disabled={stage.id === STAGES[0].id}
                        onClick={() => moveFirm(firm.id, -1)}
                        style={{ padding: '0.25rem' }}
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button 
                        className="btn btn-ghost" 
                        disabled={stage.id === STAGES[STAGES.length - 1].id}
                        onClick={() => moveFirm(firm.id, 1)}
                        style={{ padding: '0.25rem' }}
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
