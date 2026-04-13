import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import interviewData from '../data/interviewQuestions.json';
import firms from '../data/firms.json';
import DifficultyBadge from '../components/ui/DifficultyBadge';
import FirmCard from '../components/ui/FirmCard';

const tabs = [
  { id: 'quantResearch', label: 'Quant Research' },
  { id: 'quantTrading', label: 'Quant Trading' },
  { id: 'behavioral', label: 'Behavioral / Fit' },
  { id: 'firms', label: 'Firm Spotlights' },
];

function QuestionItem({ question }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="card" style={{ cursor: 'pointer' }} onClick={() => setExpanded(!expanded)}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: '0.925rem', fontWeight: 500, color: 'var(--color-text-primary)', marginBottom: '0.4rem', lineHeight: 1.5 }}>
            {question.question}
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <DifficultyBadge difficulty={question.difficulty} />
            <span style={{
              fontSize: '0.65rem', fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)',
              padding: '0.15rem 0.4rem', background: 'var(--color-accent-subtle)', borderRadius: '3px',
            }}>
              {question.firmType}
            </span>
          </div>
        </div>
        {expanded ? <ChevronUp size={18} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} /> : <ChevronDown size={18} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />}
      </div>

      {expanded && (
        <div className="animate-fade-in" style={{
          marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--color-border)',
          fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--color-text-secondary)',
          whiteSpace: 'pre-wrap',
        }}>
          {question.answer}
        </div>
      )}
    </div>
  );
}

export default function Interviews() {
  const [activeTab, setActiveTab] = useState('quantResearch');

  const tabStyle = (isActive) => ({
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    border: 'none',
    fontSize: '0.85rem',
    fontFamily: 'var(--font-body)',
    fontWeight: isActive ? 600 : 400,
    cursor: 'pointer',
    background: isActive ? 'var(--color-accent-subtle)' : 'transparent',
    color: isActive ? 'var(--color-accent)' : 'var(--color-text-secondary)',
    transition: 'all 0.2s',
  });

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div className="animate-fade-in-up">
        <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
          Interview Prep
        </h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
          Practice real interview questions from top quant firms. Click any question to reveal the answer.
        </p>
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex', gap: '0.25rem', marginBottom: '2rem',
        padding: '0.35rem', background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-default)', border: '1px solid var(--color-border)',
        flexWrap: 'wrap',
      }}>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={tabStyle(activeTab === tab.id)}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'firms' ? (
        <div className="stagger-children" style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '1rem',
        }}>
          {firms.map(firm => (
            <FirmCard key={firm.id} firm={firm} />
          ))}
        </div>
      ) : (
        <div className="stagger-children" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {(interviewData[activeTab] || []).map(q => (
            <QuestionItem key={q.id} question={q} />
          ))}
        </div>
      )}
    </div>
  );
}
