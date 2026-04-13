import React from 'react';
import topics from '../data/topics.json';
import TopicCard from '../components/ui/TopicCard';

export default function Learn({ progress }) {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div className="animate-fade-in-up">
        <h1 style={{
          fontSize: '2rem',
          fontFamily: 'var(--font-display)',
          marginBottom: '0.5rem',
        }}>
          Learn
        </h1>
        <p style={{
          fontSize: '0.9rem',
          color: 'var(--color-text-secondary)',
          marginBottom: '2rem',
          maxWidth: '600px',
        }}>
          Master the core topics tested in quant interviews — from probability and statistics
          to stochastic calculus and options pricing.
        </p>
      </div>

      <div className="stagger-children" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '1rem',
      }}>
        {topics.map((topic, i) => (
          <TopicCard
            key={topic.id}
            topic={topic}
            visited={progress.visitedTopics.includes(topic.id)}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}
