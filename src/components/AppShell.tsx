import React from 'react';
import {
  Activity,
  ArrowUpDown,
  BookOpen,
  Brain,
  Flame,
  Home,
  Moon,
  Search,
  Sliders,
  Stethoscope,
  Sun,
  User,
} from 'lucide-react';
import { useLearner } from '../context/LearnerContext';
import { ALL_TERMS } from '../data/terms';
import type { RouteId } from '../types';

interface NavEntry {
  id: RouteId;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
  section: 'learn' | 'lab';
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    route,
    navigate,
    state,
    setCurrency,
    theme,
    toggleTheme,
    setSearchOpen,
    dueTermIds,
    masteredCount,
  } = useLearner();

  const items: NavEntry[] = [
    { id: 'today', label: 'Today', shortLabel: 'Today', icon: <Home size={17} />, section: 'learn' },
    { id: 'learn', label: 'Learn Terms', shortLabel: 'Learn', icon: <BookOpen size={17} />, section: 'learn' },
    { id: 'practice', label: 'Practice & Quiz', shortLabel: 'Practice', icon: <Brain size={17} />, section: 'learn' },
    { id: 'simulator', label: 'Live Simulator', shortLabel: 'Simulate', icon: <Sliders size={17} />, section: 'lab' },
    { id: 'explorer', label: 'When ↑ / When ↓', shortLabel: 'Ripples', icon: <ArrowUpDown size={17} />, section: 'lab' },
    { id: 'diagnostic', label: 'Diagnostic Map', shortLabel: 'Diagnose', icon: <Stethoscope size={17} />, section: 'lab' },
  ];

  const initials = (state.profile.name.trim()[0] ?? 'M').toUpperCase();
  const displayName = state.profile.name.trim() || 'Marketing Learner';

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Primary Sidebar">
        <div className="sidebar-brand">
          <div className="brand-mark" aria-hidden="true">
            <Activity size={18} strokeWidth={2.5} />
          </div>
          <div>
            <div className="brand-name">Marketing Visual Engine</div>
            <div className="brand-tag">Personal Mastery Studio</div>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Main Navigation">
          <div className="nav-section-label">Study</div>
          {items
            .filter((i) => i.section === 'learn')
            .map((item) => (
              <button
                key={item.id}
                type="button"
                id={`nav-${item.id}`}
                className={`nav-item ${route === item.id ? 'active' : ''}`}
                onClick={() => navigate(item.id)}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.id === 'learn' && (
                  <span className="nav-badge">{ALL_TERMS.length}</span>
                )}
                {item.id === 'practice' && dueTermIds.length > 0 && (
                  <span className="nav-badge due">{dueTermIds.length} due</span>
                )}
              </button>
            ))}

          <div className="nav-section-label">Cause &amp; Effect Lab</div>
          {items
            .filter((i) => i.section === 'lab')
            .map((item) => (
              <button
                key={item.id}
                type="button"
                id={`nav-${item.id}`}
                className={`nav-item ${route === item.id ? 'active' : ''}`}
                onClick={() => navigate(item.id)}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            id="nav-profile"
            className="profile-btn"
            onClick={() => navigate('profile')}
          >
            <div className="avatar">{initials}</div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {displayName}
              </div>
              <div className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                {masteredCount}/{ALL_TERMS.length} mastered
              </div>
            </div>
            <User size={15} color="var(--ink-muted)" />
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 0 }}>
            <span className="topbar-title-mobile">MVE Studio</span>
            <button
              type="button"
              id="btn-global-search"
              className="search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Search marketing terms"
            >
              <Search size={15} />
              <span className="search-label">Search {ALL_TERMS.length} terms, formulas, ripples…</span>
              <span className="kbd">⌘K</span>
            </button>
          </div>

          <div className="topbar-actions">
            <span className="streak-chip" title="Current study streak">
              <Flame size={13} />
              {state.streak.current}d
            </span>
            <div className="currency-seg" role="group" aria-label="Currency toggle">
              <button
                type="button"
                id="currency-inr"
                className={state.profile.currency === 'INR' ? 'active' : ''}
                onClick={() => setCurrency('INR')}
              >
                ₹ INR
              </button>
              <button
                type="button"
                id="currency-usd"
                className={state.profile.currency === 'USD' ? 'active' : ''}
                onClick={() => setCurrency('USD')}
              >
                $ USD
              </button>
            </div>
            <button
              type="button"
              id="btn-theme-toggle"
              className="btn btn-sm"
              style={{ padding: '6px 9px' }}
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>

      <nav className="bottom-nav" aria-label="Mobile Navigation">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={route === item.id ? 'active' : ''}
            onClick={() => navigate(item.id)}
          >
            {item.icon}
            <span>{item.shortLabel}</span>
          </button>
        ))}
        <button
          type="button"
          className={route === 'profile' ? 'active' : ''}
          onClick={() => navigate('profile')}
        >
          <User size={17} />
          <span>Profile</span>
        </button>
      </nav>
    </div>
  );
}
