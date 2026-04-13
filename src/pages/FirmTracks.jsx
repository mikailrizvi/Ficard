import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Calculator, Dice5, Code, Activity, Puzzle } from 'lucide-react';

const TRACKS = [
  {
    id: 'optiver',
    firm: 'Optiver / Flow Traders',
    desc: 'Extremely fast-paced trading. Heavily indexes on lightning-fast mental math and intuitive expected value.',
    color: '#F5A623',
    modules: [
      { id: 'mental-math', title: 'Mental Math Trainer', icon: Calculator, link: '/mental-math', recommended: 'Score 80+ in 8 mins' },
      { id: 'prob-ev', title: 'Expected Value', icon: Dice5, link: '/learn/probability', recommended: 'Core module' },
      { id: 'brain-teasers', title: 'Sequences & Logic', icon: Puzzle, link: '/learn/brain-teasers', recommended: 'Core module' },
    ]
  },
  {
    id: 'jane-street',
    firm: 'Jane Street / SIG',
    desc: 'Highly academic and rigorous. Focuses on complex probability, combinations, and game theory brain teasers.',
    color: '#5B8DEF',
    modules: [
      { id: 'prob-advanced', title: 'Advanced Probability', icon: Dice5, link: '/learn/probability', recommended: 'Advanced module' },
      { id: 'brain-teasers-hard', title: 'Game Theory Puzzles', icon: Puzzle, link: '/learn/brain-teasers', recommended: 'Advanced module' },
      { id: 'programming', title: 'Recursive Algorithms', icon: Code, link: '/sandbox', recommended: 'Practice coding' },
    ]
  },
  {
    id: 'citadel',
    firm: 'Citadel / Two Sigma',
    desc: 'Systematic and data-driven. Expect heavy testing on statistics, linear algebra, and Python data manipulation.',
    color: '#A78BFA',
    modules: [
      { id: 'linear-alg', title: 'Linear Algebra', icon: Activity, link: '/learn/linear-algebra', recommended: 'Core module' },
      { id: 'stats', title: 'Statistics & Regressions', icon: Activity, link: '/learn/stats-finance', recommended: 'Core module' },
      { id: 'python', title: 'Python Pandas / Numpy', icon: Code, link: '/sandbox', recommended: 'Practice coding' },
    ]
  }
];

export default function FirmTracks() {
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div className="animate-fade-in-up">
        <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
          Firm Tracks
        </h1>
        <p style={{
          fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '2rem',
        }}>
          Every firm tests differently. Follow curated study guides based on the actual interview processes of top quantitative trading firms.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {TRACKS.map((track, i) => (
          <div key={track.id} className="card animate-fade-in-up" style={{ 
            animationDelay: `${i * 100}ms`,
            padding: '2rem', borderTop: `4px solid ${track.color}` 
          }}>
            <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', color: 'var(--color-text-primary)', marginBottom: '0.5rem' }}>
              The {track.firm} Path
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '1.5rem', lineHeight: 1.5 }}>
              {track.desc}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {track.modules.map(mod => (
                <div 
                  key={mod.id} 
                  onClick={() => navigate(mod.link)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '1rem 1.25rem', background: 'var(--color-bg-secondary)',
                    borderRadius: 'var(--radius-default)', border: '1px solid var(--color-border)',
                    cursor: 'pointer', transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = track.color}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--color-border)'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <mod.icon size={20} color={track.color} />
                    <div>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>{mod.title}</h4>
                      <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{mod.recommended}</p>
                    </div>
                  </div>
                  <ArrowRight size={16} color="var(--color-text-muted)" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
