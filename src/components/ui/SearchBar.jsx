import React, { useState } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ placeholder = 'Search...', onSearch, value, onChange }) {
  const [focused, setFocused] = useState(false);

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      maxWidth: '400px',
    }}>
      <Search
        size={16}
        style={{
          position: 'absolute',
          left: '0.75rem',
          top: '50%',
          transform: 'translateY(-50%)',
          color: focused ? 'var(--color-accent)' : 'var(--color-text-muted)',
          transition: 'color 0.2s',
        }}
      />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={(e) => e.key === 'Enter' && onSearch?.(value)}
        style={{
          width: '100%',
          padding: '0.6rem 2.25rem 0.6rem 2.25rem',
          background: 'var(--color-bg-secondary)',
          border: `1px solid ${focused ? 'var(--color-accent)' : 'var(--color-border)'}`,
          borderRadius: 'var(--radius-default)',
          color: 'var(--color-text-primary)',
          fontSize: '0.85rem',
          fontFamily: 'var(--font-body)',
          outline: 'none',
          transition: 'border-color 0.2s, box-shadow 0.2s',
          boxShadow: focused ? '0 0 0 2px rgba(91,141,239,0.15)' : 'none',
        }}
      />
      {value && (
        <button
          onClick={() => onChange?.('')}
          style={{
            position: 'absolute',
            right: '0.6rem',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--color-text-muted)',
            padding: '0.2rem',
            display: 'flex',
          }}
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
