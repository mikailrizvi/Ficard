import React from 'react';
import { ExternalLink, BookOpen, GraduationCap, Wrench, Users, Code } from 'lucide-react';

const resources = [
  {
    category: 'Books',
    icon: BookOpen,
    color: '#5B8DEF',
    items: [
      { title: 'A Primer for the Mathematics of Financial Engineering', author: 'Dan Stefanica', desc: 'The go-to math review book for aspiring quants.' },
      { title: 'Heard on the Street', author: 'Timothy Crack', desc: 'Classic collection of quant interview questions and brainteasers.' },
      { title: 'Fifty Challenging Problems in Probability', author: 'Frederick Mosteller', desc: 'Short, elegant probability problems — perfect interview prep.' },
      { title: 'Options, Futures, and Other Derivatives', author: 'John Hull', desc: 'The definitive textbook on derivatives. Required reading for any quant role.' },
      { title: 'Stochastic Calculus for Finance I & II', author: 'Steven Shreve', desc: 'Rigorous introduction to stochastic calculus and its financial applications.' },
    ],
  },
  {
    category: 'Courses',
    icon: GraduationCap,
    color: '#7BA4F7',
    items: [
      { title: 'MIT OCW — Linear Algebra (18.06)', url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/', desc: 'Gilbert Strang\'s legendary linear algebra course.' },
      { title: 'MIT OCW — Probability (6.041)', url: 'https://ocw.mit.edu/courses/6-041-probabilistic-systems-analysis-and-applied-probability-fall-2010/', desc: 'Comprehensive probability course with applications.' },
      { title: 'Khan Academy — Statistics & Probability', url: 'https://www.khanacademy.org/math/statistics-probability', desc: 'Great for building intuition from scratch.' },
      { title: 'Coursera — Financial Engineering & Risk Mgmt', url: 'https://www.coursera.org/learn/financial-engineering-1', desc: 'Columbia\'s financial engineering series on Coursera.' },
    ],
  },
  {
    category: 'Tools',
    icon: Wrench,
    color: '#5B8DEF',
    items: [
      { title: 'Desmos', url: 'https://www.desmos.com/calculator', desc: 'Beautiful graphing calculator — great for visualizing functions and distributions.' },
      { title: 'Wolfram Alpha', url: 'https://www.wolframalpha.com/', desc: 'Computational engine for solving equations, integrals, and probability problems.' },
      { title: 'Google Colab', url: 'https://colab.research.google.com/', desc: 'Free Python notebooks in the cloud — perfect for quant prototyping.' },
      { title: 'QuantLib (Python)', url: 'https://www.quantlib.org/', desc: 'Open-source library for quantitative finance — derivatives pricing, risk, and more.' },
    ],
  },
  {
    category: 'Communities',
    icon: Users,
    color: '#7BA4F7',
    items: [
      { title: 'Wall Street Oasis', url: 'https://www.wallstreetoasis.com/', desc: 'Forums for finance career advice, interview prep, and industry discussions.' },
      { title: 'QuantNet', url: 'https://quantnet.com/', desc: 'Community focused on MFE programs, quant careers, and technical discussions.' },
      { title: 'Reddit r/quant', url: 'https://www.reddit.com/r/quant/', desc: 'Active subreddit for quant finance discussion, career advice, and resources.' },
      { title: 'Wilmott Forums', url: 'https://forum.wilmott.com/', desc: 'Long-running quantitative finance community with deep technical discussions.' },
    ],
  },
  {
    category: 'Practice Platforms',
    icon: Code,
    color: '#5B8DEF',
    items: [
      { title: 'Brainstellar', url: 'https://brainstellar.com/', desc: 'Curated probability puzzles and brain teasers — quant interview focused.' },
      { title: 'LeetCode', url: 'https://leetcode.com/', desc: 'Coding problems for technical interviews — essential for QD and quant engineering roles.' },
      { title: 'Project Euler', url: 'https://projecteuler.net/', desc: 'Mathematical and computational problems that build deep problem-solving skills.' },
      { title: 'Green Book (Prob. Problems)', url: '#', desc: 'Collection of probability problems commonly asked in quant interviews.' },
    ],
  },
];

export default function Resources() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div className="animate-fade-in-up">
        <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
          Resources
        </h1>
        <p style={{
          fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '2rem',
        }}>
          Curated books, courses, tools, and communities to accelerate your quant career journey.
        </p>
      </div>

      <div className="stagger-children" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {resources.map((section) => (
          <div key={section.category}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{
                width: 36, height: 36, borderRadius: 'var(--radius-default)',
                background: `${section.color}12`, border: `1px solid ${section.color}25`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <section.icon size={18} style={{ color: section.color }} />
              </div>
              <h2 style={{
                fontSize: '1.25rem', fontFamily: 'var(--font-display)',
                color: 'var(--color-text-primary)',
              }}>
                {section.category}
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {section.items.map((item, i) => (
                <div key={i} className="card" style={{
                  padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between',
                  alignItems: 'flex-start', gap: '1rem',
                }}>
                  <div>
                    <h4 style={{
                      fontSize: '0.925rem', fontWeight: 600, color: 'var(--color-text-primary)',
                      marginBottom: '0.2rem',
                    }}>
                      {item.title}
                      {item.author && (
                        <span style={{
                          fontSize: '0.78rem', fontWeight: 400, color: 'var(--color-text-muted)',
                          marginLeft: '0.5rem',
                        }}>
                          — {item.author}
                        </span>
                      )}
                    </h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                      {item.desc}
                    </p>
                  </div>
                  {item.url && item.url !== '#' && (
                    <a href={item.url} target="_blank" rel="noopener noreferrer"
                      style={{
                        flexShrink: 0, padding: '0.4rem', borderRadius: '6px',
                        color: 'var(--color-text-muted)', transition: 'color 0.2s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.color = 'var(--color-accent)'}
                      onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-muted)'}
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
