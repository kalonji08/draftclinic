import { useState, useMemo, useRef, useEffect } from 'react';
import Fuse from 'fuse.js';

interface Prompt {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
}

const catColors: Record<string, string> = {
  studying: '#5B7FBF',
  writing: '#4E9A7D',
  coding: '#8B6CB5',
  productivity: '#C4956A',
};

export default function SearchBar({ prompts, variant = 'default' }: { prompts: Prompt[]; variant?: 'hero' | 'default' }) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const fuse = useMemo(() => new Fuse(prompts, {
    keys: [{ name: 'title', weight: 2 }, { name: 'tags', weight: 1.5 }, { name: 'description', weight: 1 }, { name: 'category', weight: 0.5 }],
    threshold: 0.35,
  }), [prompts]);

  const results = query.length > 0 ? fuse.search(query).map(r => r.item) : [];
  const show = focused && query.length > 0;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setFocused(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const hero = variant === 'hero';

  return (
    <div ref={ref} className="relative w-full max-w-lg">
      <div className="relative">
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px]" style={{ color: hero ? 'rgba(255,255,255,0.35)' : 'var(--color-text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search prompts..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          className="w-full pl-11 pr-10 text-[13px] transition-all outline-none"
          style={hero ? {
            padding: '14px 40px 14px 44px',
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '8px',
            color: 'white',
            backdropFilter: 'blur(8px)',
          } : {
            padding: '12px 40px 12px 44px',
            background: 'var(--color-bg-card)',
            border: '1px solid var(--color-border)',
            borderRadius: '8px',
            color: 'var(--color-text)',
          }}
        />
        {query.length > 0 && (
          <button onClick={() => { setQuery(''); setFocused(false); }} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: hero ? 'rgba(255,255,255,0.35)' : 'var(--color-text-muted)' }}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {show && (
        <div className="absolute top-full left-0 right-0 mt-1.5 rounded-lg overflow-hidden z-50 shadow-xl" style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}>
          {results.length === 0 ? (
            <div className="p-5 text-sm text-center" style={{ color: 'var(--color-text-muted)' }}>
              No results for "{query}"
            </div>
          ) : (
            <ul className="py-1">
              {results.slice(0, 6).map(p => (
                <li key={p.slug}>
                  <a href={`/prompts/${p.slug}`} className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:opacity-80" style={{ color: 'var(--color-text)' }}>
                    <span className="w-1.5 h-1.5 rounded-sm flex-shrink-0" style={{ backgroundColor: catColors[p.category] || '#94a3b8' }} />
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-medium truncate">{p.title}</div>
                      <div className="text-[11px] mt-0.5 truncate" style={{ color: 'var(--color-text-muted)' }}>{p.description}</div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
