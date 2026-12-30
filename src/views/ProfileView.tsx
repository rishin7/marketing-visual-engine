import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Play,
  Trash2,
  Upload,
} from 'lucide-react';
import { useLearner } from '../context/LearnerContext';
import { ALL_TERMS } from '../data/terms';
import { formatMoney } from '../lib/math';
import type { CurrencyCode, LearnerProfile } from '../types';

export function ProfileView() {
  const {
    state,
    updateProfile,
    exportBackup,
    importBackup,
    resetAllProgress,
    deleteSnapshot,
    setSimState,
    setApplyFatigue,
    navigate,
    masteredCount,
  } = useLearner();

  const [name, setName] = useState(state.profile.name);
  const [level, setLevel] = useState<LearnerProfile['experienceLevel']>(state.profile.experienceLevel);
  const [dailyNew, setDailyNew] = useState(state.profile.dailyNewGoal);
  const [dailyRev, setDailyRev] = useState(state.profile.dailyReviewGoal);
  const [currency, setCurrency] = useState<CurrencyCode>(state.profile.currency);
  const [profileMsg, setProfileMsg] = useState('');
  const [importMsg, setImportMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSaveProfile = () => {
    updateProfile({
      name: name.trim(),
      experienceLevel: level,
      dailyNewGoal: dailyNew,
      dailyReviewGoal: dailyRev,
      currency,
      onboarded: true,
    });
    setProfileMsg('Profile saved to this browser.');
    window.setTimeout(() => setProfileMsg(''), 2500);
  };

  const handleDownload = () => {
    const json = exportBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `marketing-visual-engine-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importBackup(String(reader.result ?? ''), importMode);
      if (res.ok) {
        setImportMsg({ ok: true, text: `Backup imported successfully (${importMode} mode).` });
      } else {
        setImportMsg({ ok: false, text: res.error });
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 900 }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1>Learner Profile &amp; Backups</h1>
          <p className="page-subtitle">
            Personal settings stored privately in your browser (`localStorage`). Export JSON anytime to keep a safe copy or move devices.
          </p>
        </div>
      </div>

      {/* Profile Settings */}
      <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="section-label" style={{ marginBottom: 0 }}>Study Preferences</div>
        <div className="grid-2">
          <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <span style={{ fontSize: 12.5, fontWeight: 600 }}>Display Name</span>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Rishin" />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <span style={{ fontSize: 12.5, fontWeight: 600 }}>Experience Level</span>
            <select className="select" value={level} onChange={(e) => setLevel(e.target.value as LearnerProfile['experienceLevel'])}>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <span style={{ fontSize: 12.5, fontWeight: 600 }}>Daily New Terms Goal</span>
            <input type="number" className="input mono" min={1} max={50} value={dailyNew} onChange={(e) => setDailyNew(Number(e.target.value))} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <span style={{ fontSize: 12.5, fontWeight: 600 }}>Daily Review Goal</span>
            <input type="number" className="input mono" min={1} max={100} value={dailyRev} onChange={(e) => setDailyRev(Number(e.target.value))} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <span style={{ fontSize: 12.5, fontWeight: 600 }}>Default Currency</span>
            <select className="select" value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
              <option value="INR">₹ INR</option>
              <option value="USD">$ USD</option>
            </select>
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <span style={{ fontSize: 12.5, fontWeight: 600 }}>Appearance</span>
            <select
              className="select"
              value={state.profile.theme === 'dark' ? 'dark' : 'light'}
              onChange={(e) => updateProfile({ theme: e.target.value === 'dark' ? 'dark' : 'light' })}
            >
              <option value="light">Light mode</option>
              <option value="dark">Dark mode</option>
            </select>
          </label>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <span style={{ fontSize: 12.5, color: 'var(--good)', display: 'flex', alignItems: 'center', gap: 5 }}>
            {profileMsg && <><CheckCircle2 size={14} /> {profileMsg}</>}
          </span>
          <button type="button" className="btn btn-primary" onClick={handleSaveProfile}>
            Save Profile
          </button>
        </div>
      </div>

      {/* Saved Simulator Snapshots */}
      <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="section-label" style={{ marginBottom: 0 }}>
          Saved Simulator Snapshots ({state.savedSnapshots.length})
        </div>
        {state.savedSnapshots.length === 0 ? (
          <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
            No snapshots saved yet. Open the Live Simulator and click “Save Snapshot” to compare scenarios later.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {state.savedSnapshots.map((snap) => (
              <div
                key={snap.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 10,
                  padding: '10px 12px',
                  border: '1px solid var(--border-default)',
                  borderRadius: 'var(--r-sm)',
                  background: 'var(--bg-hover)',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13.5 }}>{snap.label}</div>
                  <div className="mono" style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                    Spend {formatMoney(snap.state.spend, state.profile.currency)} · CPM {formatMoney(snap.state.cpm, state.profile.currency)} · CTR {snap.state.ctr}% · CVR {snap.state.cvr}% · Freq {snap.state.freq}x
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => {
                      setSimState({ ...snap.state });
                      setApplyFatigue(snap.applyFatigue);
                      navigate('simulator');
                    }}
                  >
                    <Play size={12} /> Load
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteSnapshot(snap.id)}
                    aria-label="Delete snapshot"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Backup Export / Import */}
      <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="section-label" style={{ marginBottom: 0 }}>Backup &amp; Restore Progress</div>
        <div style={{ fontSize: 13.2, color: 'var(--ink-secondary)' }}>
          Currently tracking <strong>{masteredCount}/{ALL_TERMS.length}</strong> mastered terms,{' '}
          <strong>{state.bookmarks.length}</strong> bookmarks,{' '}
          <strong>{Object.keys(state.notes).length}</strong> notes, and{' '}
          <strong>{state.quizHistory.length}</strong> quiz sessions.
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <button type="button" className="btn btn-primary" onClick={handleDownload}>
            <Download size={15} /> Export JSON Backup
          </button>
          <select
            className="select"
            style={{ width: 'auto' }}
            value={importMode}
            onChange={(e) => setImportMode(e.target.value as 'merge' | 'replace')}
            aria-label="Import mode"
          >
            <option value="merge">Merge with current</option>
            <option value="replace">Replace current</option>
          </select>
          <button type="button" className="btn" onClick={() => fileRef.current?.click()}>
            <Upload size={15} /> Import JSON Backup
          </button>
          <input ref={fileRef} type="file" accept="application/json" style={{ display: 'none' }} onChange={handleFileImport} />
        </div>
        {importMsg && (
          <div className={`notice-banner ${importMsg.ok ? 'good' : 'bad'}`}>
            {importMsg.text}
          </div>
        )}
      </div>

      {/* Quiz History */}
      {state.quizHistory.length > 0 && (
        <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="section-label" style={{ marginBottom: 0 }}>Recent Quiz History</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {state.quizHistory.slice(0, 8).map((q) => (
              <div
                key={q.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '8px 10px',
                  borderRadius: 8,
                  background: 'var(--bg-hover)',
                  border: '1px solid var(--border-default)',
                  fontSize: 12.5,
                }}
              >
                <span>
                  <strong style={{ textTransform: 'capitalize' }}>{q.mode.replace('-', ' ')}</strong> · {q.trackId}
                </span>
                <span className="mono" style={{ fontWeight: 700 }}>
                  {q.score}/{q.total} ({Math.round((q.score / Math.max(1, q.total)) * 100)}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reset Zone */}
      <div className="card card-pad" style={{ borderColor: 'var(--bad-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--bad)' }}>Reset All Local Progress</div>
          <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
            Clears mastery history, notes, bookmarks, quiz logs, and snapshots from this browser.
          </div>
        </div>
        {!confirmReset ? (
          <button type="button" className="btn btn-danger btn-sm" onClick={() => setConfirmReset(true)}>
            Reset Progress
          </button>
        ) : (
          <div style={{ display: 'flex', gap: 6 }}>
            <button type="button" className="btn btn-sm" onClick={() => setConfirmReset(false)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => {
                resetAllProgress();
                setConfirmReset(false);
              }}
            >
              Confirm Erase
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
