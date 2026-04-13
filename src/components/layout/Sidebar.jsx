import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Home, BookOpen, Dumbbell, MessageSquare, BookA, ExternalLink,
  ChevronLeft, ChevronRight, Dice5, Grid3x3, TrendingUp, BarChart3,
  LineChart, Landmark, PieChart, Code, Activity, Puzzle, Calculator, Briefcase,
  Sun, Moon
} from 'lucide-react';

const topicIcons = {
  probability: Dice5, 'linear-algebra': Grid3x3, calculus: TrendingUp,
  markets: BarChart3, 'options-pricing': LineChart, 'fixed-income': Landmark,
  portfolio: PieChart, programming: Code, 'stats-finance': Activity,
  'brain-teasers': Puzzle, 'mental-math': Calculator, career: Briefcase,
};

const mainNav = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/learn', label: 'Learn', icon: BookOpen, hasChildren: true },
  { path: '/tracks', label: 'Firm Tracks', icon: TrendingUp },
  { path: '/practice', label: 'Practice', icon: Dumbbell },
  { path: '/mental-math', label: 'Math Trainer', icon: Calculator },
  { path: '/sandbox', label: 'Python Sandbox', icon: Code },
  { path: '/interviews', label: 'Interview Prep', icon: MessageSquare },
  { path: '/recruiting', label: 'Recruiting CRM', icon: Briefcase },
  { path: '/glossary', label: 'Glossary', icon: BookA },
  { path: '/resources', label: 'Resources', icon: ExternalLink },
];

const learnTopics = [
  { id: 'probability', title: 'Probability & Statistics' },
  { id: 'linear-algebra', title: 'Linear Algebra' },
  { id: 'calculus', title: 'Calculus & Stochastic Calc' },
  { id: 'markets', title: 'Financial Markets' },
  { id: 'options-pricing', title: 'Options & Derivatives' },
  { id: 'fixed-income', title: 'Fixed Income' },
  { id: 'portfolio', title: 'Portfolio Theory' },
  { id: 'programming', title: 'Programming for Quants' },
  { id: 'stats-finance', title: 'Statistics for Finance' },
  { id: 'brain-teasers', title: 'Brain Teasers' },
  { id: 'mental-math', title: 'Mental Math' },
  { id: 'career', title: 'Career Guide' },
];

export default function Sidebar({ collapsed, onToggle }) {
  const location = useLocation();
  const [learnOpen, setLearnOpen] = useState(location.pathname.startsWith('/learn'));
  const isOnLearn = location.pathname.startsWith('/learn');
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    setTheme(document.documentElement.getAttribute('data-theme') || 'dark');
    
    // Listen for custom themechange event from other tabs or components
    const handleThemeChange = () => {
      setTheme(document.documentElement.getAttribute('data-theme') || 'dark');
    };
    window.addEventListener('themechange', handleThemeChange);
    return () => window.removeEventListener('themechange', handleThemeChange);
  }, []);

  const linkStyle = (isActive) => ({
    display: 'flex',
    alignItems: 'center',
    gap: collapsed ? 0 : '0.75rem',
    justifyContent: collapsed ? 'center' : 'flex-start',
    padding: collapsed ? '0.65rem' : '0.55rem 1rem',
    borderRadius: 'var(--radius-default)',
    fontSize: '0.85rem',
    fontWeight: isActive ? 600 : 400,
    color: isActive ? '#fff' : 'var(--color-text-secondary)',
    background: isActive ? 'var(--color-accent-subtle)' : 'transparent',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
  });

  const subLinkStyle = (isActive) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.4rem 0.75rem 0.4rem 1.5rem',
    borderRadius: '6px',
    fontSize: '0.78rem',
    fontWeight: isActive ? 600 : 400,
    color: isActive ? 'var(--color-accent)' : 'var(--color-text-muted)',
    background: isActive ? 'var(--color-accent-subtle)' : 'transparent',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
  });

  return (
    <aside style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: collapsed ? '64px' : '260px',
      height: '100vh',
      background: 'var(--color-bg-secondary)',
      borderRight: '1px solid var(--color-border)',
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.3s ease',
      zIndex: 40,
      overflowY: 'auto',
      overflowX: 'hidden',
    }}>
      {/* Logo */}
      <div style={{
        padding: collapsed ? '1.25rem 0.5rem' : '1.25rem 1.25rem',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {!collapsed && (
          <NavLink to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{
              fontSize: '1.35rem',
              fontFamily: 'var(--font-display)',
              color: '#fff',
              letterSpacing: '-0.02em',
            }}>
              Ficard
            </span>
            <span style={{
              fontSize: '0.55rem',
              fontFamily: 'var(--font-mono)',
              color: 'var(--color-text-muted)',
              background: 'var(--color-accent-subtle)',
              padding: '0.15rem 0.4rem',
              borderRadius: '3px',
              textTransform: 'uppercase',
            }}>
              beta
            </span>
          </NavLink>
        )}
        <button
          onClick={onToggle}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--color-text-muted)',
            padding: '0.35rem',
            borderRadius: '6px',
            display: 'flex',
            transition: 'color 0.2s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-accent)'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-muted)'}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <nav style={{ padding: '0.75rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
        {mainNav.map((item) => {
          if (item.hasChildren) {
            return (
              <div key={item.path}>
                <div
                  onClick={() => !collapsed && setLearnOpen(!learnOpen)}
                  style={{
                    ...linkStyle(isOnLearn),
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => { if (!isOnLearn) e.currentTarget.style.color = 'var(--color-text-primary)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                  onMouseLeave={(e) => { if (!isOnLearn) e.currentTarget.style.color = 'var(--color-text-secondary)'; e.currentTarget.style.background = isOnLearn ? 'var(--color-accent-subtle)' : 'transparent'; }}
                >
                  <item.icon size={18} />
                  {!collapsed && <span style={{ flex: 1 }}>{item.label}</span>}
                </div>
                {!collapsed && learnOpen && (
                  <div style={{
                    marginTop: '0.2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.1rem',
                    borderLeft: '1px solid var(--color-border)',
                    marginLeft: '1.25rem',
                    paddingLeft: '0.5rem',
                  }}>
                    {learnTopics.map((topic) => {
                      const TopicIcon = topicIcons[topic.id] || BookOpen;
                      const isActive = location.pathname === `/learn/${topic.id}`;
                      return (
                        <NavLink
                          key={topic.id}
                          to={`/learn/${topic.id}`}
                          style={subLinkStyle(isActive)}
                          onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.color = 'var(--color-text-secondary)'; }}
                          onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.color = 'var(--color-text-muted)'; }}
                        >
                          <TopicIcon size={13} />
                          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{topic.title}</span>
                        </NavLink>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              style={({ isActive }) => linkStyle(isActive)}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
              onMouseLeave={(e) => {
                const active = location.pathname === item.path || (item.path === '/' && location.pathname === '/');
                e.currentTarget.style.background = active ? 'var(--color-accent-subtle)' : 'transparent';
              }}
            >
              <item.icon size={18} />
              {!collapsed && item.label}
            </NavLink>
          );
        })}
      </nav>

      {/* Theme Toggle */}
      {!collapsed && (
         <div style={{ padding: '0 1.25rem', marginBottom: '1rem' }}>
            <button
              onClick={() => {
                const current = document.documentElement.getAttribute('data-theme') || 'dark';
                const next = current === 'dark' ? 'light' : 'dark';
                document.documentElement.setAttribute('data-theme', next);
                localStorage.setItem('ficard_theme', next);
                setTheme(next);
                window.dispatchEvent(new Event('themechange'));
              }}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%',
                padding: '0.5rem 0.75rem', borderRadius: '6px', border: '1px solid var(--color-border)',
                background: 'var(--color-bg-card)', color: 'var(--color-text-secondary)',
                cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
                transition: 'all 0.2s', justifyContent: 'center'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-text-primary)'; e.currentTarget.style.borderColor = 'var(--color-accent)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--color-text-secondary)'; e.currentTarget.style.borderColor = 'var(--color-border)'; }}
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>
         </div>
      )}

      {/* Footer */}
      {!collapsed && (
        <div style={{
          padding: '1rem 1.25rem',
          borderTop: '1px solid var(--color-border)',
          fontSize: '0.65rem',
          color: 'var(--color-text-muted)',
          fontFamily: 'var(--font-mono)',
        }}>
          Built for future quants.
        </div>
      )}
    </aside>
  );
}
