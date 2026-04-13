import React from 'react';
import { useLocation, NavLink } from 'react-router-dom';
import { Home, BookOpen, Dumbbell, Menu } from 'lucide-react';

export default function MobileNav({ onOpenSidebar }) {
  const location = useLocation();

  const items = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/learn', label: 'Learn', icon: BookOpen },
    { path: '/practice', label: 'Practice', icon: Dumbbell },
    { path: '#', label: 'More', icon: Menu, action: onOpenSidebar },
  ];

  return (
    <nav className="mobile-bottom-nav">
      {items.map((item) => {
        const isActive = item.path === '/'
          ? location.pathname === '/'
          : location.pathname.startsWith(item.path);

        if (item.action) {
          return (
            <button
              key={item.label}
              onClick={item.action}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.2rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--color-text-muted)',
                fontSize: '0.6rem',
                fontFamily: 'var(--font-mono)',
                padding: '0.3rem 0.75rem',
              }}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          );
        }

        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.2rem',
              textDecoration: 'none',
              color: isActive ? 'var(--color-accent)' : 'var(--color-text-muted)',
              fontSize: '0.6rem',
              fontFamily: 'var(--font-mono)',
              padding: '0.3rem 0.75rem',
              transition: 'color 0.2s',
            }}
          >
            <item.icon size={20} />
            {item.label}
          </NavLink>
        );
      })}
    </nav>
  );
}
