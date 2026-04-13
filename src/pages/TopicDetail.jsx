import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import topics from '../data/topics.json';
import FormulaBlock from '../components/ui/FormulaBlock';
import DifficultyBadge from '../components/ui/DifficultyBadge';
import MiniSandbox from '../components/ui/MiniSandbox';
import { CheckCircle2, XCircle } from 'lucide-react';

const levelOrder = { foundations: 0, core: 1, advanced: 2 };
const levelLabels = {
  foundations: { label: 'Foundations', desc: 'Start here — plain-English definitions and intuition' },
  core: { label: 'Core Concepts', desc: 'The formulas and techniques you need to know' },
  advanced: { label: 'Advanced', desc: 'Deeper theory and interview-level material' },
};

export default function TopicDetail({ onVisitTopic }) {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const [selectedSubtopic, setSelectedSubtopic] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});

  const handleQuizAnswer = (subIndex, optionIndex) => {
    setQuizAnswers(prev => ({ ...prev, [subIndex]: optionIndex }));
  };

  const topic = topics.find(t => t.id === topicId);
  const topicIndex = topics.findIndex(t => t.id === topicId);
  const prevTopic = topicIndex > 0 ? topics[topicIndex - 1] : null;
  const nextTopic = topicIndex < topics.length - 1 ? topics[topicIndex + 1] : null;

  useEffect(() => {
    if (topic) {
      onVisitTopic?.(topic.id);
      setSelectedSubtopic(0);
      setQuizAnswers({});
    }
  }, [topicId]);

  if (!topic) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>Topic not found</h2>
        <button className="btn btn-primary" onClick={() => navigate('/learn')}>Back to Learn</button>
      </div>
    );
  }

  // Check if subtopics have levels
  const hasLevels = topic.subtopics?.some(s => s.level);
  const sub = topic.subtopics?.[selectedSubtopic];

  // Group subtopics by level if levels exist
  const groupedSubtopics = hasLevels
    ? Object.entries(
        topic.subtopics.reduce((acc, st, idx) => {
          const level = st.level || 'core';
          if (!acc[level]) acc[level] = [];
          acc[level].push({ ...st, originalIndex: idx });
          return acc;
        }, {})
      ).sort(([a], [b]) => (levelOrder[a] ?? 1) - (levelOrder[b] ?? 1))
    : null;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* Breadcrumb */}
      <div className="animate-fade-in" style={{
        display: 'flex', alignItems: 'center', gap: '0.5rem',
        marginBottom: '1.5rem', fontSize: '0.8rem', fontFamily: 'var(--font-mono)',
      }}>
        <span
          onClick={() => navigate('/learn')}
          style={{ color: 'var(--color-text-muted)', cursor: 'pointer', transition: 'color 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--color-accent)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-muted)'}
        >
          Learn
        </span>
        <ChevronRight size={14} style={{ color: 'var(--color-text-muted)' }} />
        <span style={{ color: 'var(--color-accent)' }}>{topic.title}</span>
      </div>

      {/* Title */}
      <div className="animate-fade-in-up">
        <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', marginBottom: '0.5rem', color: '#fff' }}>
          {topic.title}
        </h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
          {topic.description}
        </p>
      </div>

      {/* Subtopic navigation — grouped by difficulty if levels exist */}
      {topic.subtopics && topic.subtopics.length > 0 && (
        <div style={{
          marginBottom: '2rem',
          paddingBottom: '1rem',
          borderBottom: '1px solid var(--color-border)',
        }}>
          {groupedSubtopics ? (
            // Grouped by level
            groupedSubtopics.map(([level, subtopics]) => (
              <div key={level} style={{ marginBottom: '0.75rem' }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem',
                }}>
                  <DifficultyBadge difficulty={level} />
                  <span style={{
                    fontSize: '0.72rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)',
                  }}>
                    {levelLabels[level]?.desc || ''}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                  {subtopics.map((st) => (
                    <button
                      key={st.id}
                      onClick={() => setSelectedSubtopic(st.originalIndex)}
                      className="animate-fade-in"
                      style={{
                        padding: '0.4rem 0.85rem',
                        borderRadius: '6px',
                        border: 'none',
                        fontSize: '0.78rem',
                        fontFamily: 'var(--font-body)',
                        fontWeight: selectedSubtopic === st.originalIndex ? 600 : 400,
                        cursor: 'pointer',
                        background: selectedSubtopic === st.originalIndex ? 'var(--color-accent-subtle)' : 'var(--color-bg-card)',
                        color: selectedSubtopic === st.originalIndex ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                        borderWidth: '1px',
                        borderStyle: 'solid',
                        borderColor: selectedSubtopic === st.originalIndex ? 'var(--color-accent-border)' : 'var(--color-border)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {st.title}
                    </button>
                  ))}
                </div>
              </div>
            ))
          ) : (
            // Flat list (no levels)
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {topic.subtopics.map((st, i) => (
                <button
                  key={st.id}
                  onClick={() => setSelectedSubtopic(i)}
                  className="animate-fade-in"
                  style={{
                    padding: '0.4rem 0.85rem',
                    borderRadius: '6px',
                    border: 'none',
                    fontSize: '0.78rem',
                    fontFamily: 'var(--font-body)',
                    fontWeight: selectedSubtopic === i ? 600 : 400,
                    cursor: 'pointer',
                    background: selectedSubtopic === i ? 'var(--color-accent-subtle)' : 'var(--color-bg-card)',
                    color: selectedSubtopic === i ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                    borderWidth: '1px',
                    borderStyle: 'solid',
                    borderColor: selectedSubtopic === i ? 'var(--color-accent-border)' : 'var(--color-border)',
                    transition: 'all 0.2s',
                  }}
                >
                  {st.title}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Subtopic content */}
      {sub && (
        <div className="animate-fade-in" key={sub.id}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <h2 style={{
              fontSize: '1.5rem', fontFamily: 'var(--font-display)',
              color: '#fff',
            }}>
              {sub.title}
            </h2>
            {sub.level && <DifficultyBadge difficulty={sub.level} />}
          </div>

          {/* Content */}
          <div style={{
            fontSize: '0.9rem', lineHeight: 1.8, color: 'var(--color-text-secondary)',
            marginBottom: '1.5rem', whiteSpace: 'pre-wrap',
          }}>
            {sub.content}
          </div>

          {/* Formula */}
          {sub.formula && <FormulaBlock formula={sub.formula} label="Key Formula" variables={sub.variables} />}

          {/* Example */}
          {sub.example && (
            <div style={{
              margin: '1.5rem 0',
              padding: '1rem 1.25rem',
              background: 'rgba(167, 139, 250, 0.04)',
              border: '1px solid rgba(167, 139, 250, 0.15)',
              borderRadius: 'var(--radius-default)',
              borderLeft: '3px solid #A78BFA',
            }}>
              <div style={{
                fontSize: '0.75rem', fontWeight: 600, color: '#A78BFA',
                textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem',
                fontFamily: 'var(--font-mono)',
              }}>
                Worked Example
              </div>
              <div style={{
                fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--color-text-secondary)',
                whiteSpace: 'pre-wrap',
              }}>
                {sub.example}
              </div>
            </div>
          )}

          {/* Python Sandbox */}
          {sub.pythonSnippet && (
            <MiniSandbox defaultCode={sub.pythonSnippet} />
          )}

          {/* Test Yourself (Quiz) */}
          {sub.quiz && (
            <div style={{
              margin: '2rem 0', padding: '1.5rem', background: 'var(--color-bg-secondary)',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)'
            }}>
              <h3 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-display)', color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Test Yourself
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-primary)', marginBottom: '1rem' }}>
                {sub.quiz.question}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {sub.quiz.options.map((opt, i) => {
                  const isSelected = quizAnswers[selectedSubtopic] === i;
                  const isCorrect = i === sub.quiz.answer;
                  const showResult = quizAnswers[selectedSubtopic] !== undefined;

                  let bg = 'var(--color-bg-card)';
                  let border = 'var(--color-border)';
                  if (showResult && isCorrect) {
                     bg = 'rgba(16, 185, 129, 0.1)';
                     border = '#10B981';
                  } else if (showResult && isSelected && !isCorrect) {
                     bg = 'rgba(239, 107, 107, 0.1)';
                     border = '#EF6B6B';
                  }

                  return (
                    <button
                      key={i}
                      disabled={showResult}
                      onClick={() => handleQuizAnswer(selectedSubtopic, i)}
                      style={{
                        padding: '0.75rem 1rem', textAlign: 'left', background: bg, border: `1px solid ${border}`,
                        borderRadius: 'var(--radius-default)', color: 'var(--color-text-secondary)',
                        cursor: showResult ? 'default' : 'pointer', transition: 'all 0.2s',
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                      }}
                    >
                      {opt}
                      {showResult && isCorrect && <CheckCircle2 size={18} color="#10B981" />}
                      {showResult && isSelected && !isCorrect && <XCircle size={18} color="#EF6B6B" />}
                    </button>
                  );
                })}
              </div>
              {quizAnswers[selectedSubtopic] !== undefined && (
                <div className="animate-fade-in" style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                  <strong style={{ color: '#A78BFA' }}>Explanation:</strong> {sub.quiz.explanation}
                </div>
              )}
            </div>
          )}

          {/* Related problems CTA */}
          {sub.relatedProblems?.length > 0 && (
             <div style={{ display: 'flex', justifyContent: 'center' }}>
              <button
                className="btn btn-ghost"
                onClick={() => navigate('/practice')}
                style={{ marginTop: '1rem' }}
              >
                Try Related Problems <ArrowRight size={14} />
              </button>
             </div>
          )}

          {/* Massive Pagination block */}
        </div>
      )}

      {/* Massive Pagination block */}
      <div style={{ display: 'flex', gap: '1rem', marginTop: '3rem', flexWrap: 'wrap' }}>
            {/* Previous Block */}
            {selectedSubtopic > 0 ? (
              <button
                onClick={() => { setSelectedSubtopic(selectedSubtopic - 1); setQuizAnswers({}); window.scrollTo(0,0); }}
                style={{ flex: '1 1 200px', padding: '1.5rem', background: 'var(--color-bg-secondary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', textAlign: 'left', cursor: 'pointer' }}
              >
                <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Previous Lesson</div>
                <div style={{ fontSize: '1.1rem', color: 'var(--color-accent)', fontWeight: 600 }}>&laquo; {topic.subtopics[selectedSubtopic - 1].title}</div>
              </button>
            ) : prevTopic ? (
               <button
                onClick={() => navigate(`/learn/${prevTopic.id}`)}
                style={{ flex: '1 1 200px', padding: '1.5rem', background: 'var(--color-bg-secondary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', textAlign: 'left', cursor: 'pointer' }}
              >
                <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Previous Topic</div>
                <div style={{ fontSize: '1.1rem', color: 'var(--color-accent)', fontWeight: 600 }}>&laquo; {prevTopic.title}</div>
              </button>
            ) : <div style={{ flex: '1 1 200px' }} />}

            {/* Next Block */}
            {selectedSubtopic < topic.subtopics.length - 1 ? (
              <button
                onClick={() => { setSelectedSubtopic(selectedSubtopic + 1); setQuizAnswers({}); window.scrollTo(0,0); }}
                style={{ flex: '1 1 200px', padding: '1.5rem', background: 'var(--color-accent)', border: 'none', borderRadius: 'var(--radius-lg)', textAlign: 'right', cursor: 'pointer' }}
              >
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Next Lesson</div>
                <div style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 600 }}>{topic.subtopics[selectedSubtopic + 1].title} &raquo;</div>
              </button>
            ) : nextTopic ? (
               <button
                onClick={() => navigate(`/learn/${nextTopic.id}`)}
                style={{ flex: '1 1 200px', padding: '1.5rem', background: 'var(--color-accent)', border: 'none', borderRadius: 'var(--radius-lg)', textAlign: 'right', cursor: 'pointer' }}
              >
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Next Topic</div>
                <div style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 600 }}>{nextTopic.title} &raquo;</div>
              </button>
            ) : <div style={{ flex: '1 1 200px' }} />}
          </div>

    </div>
  );
}
