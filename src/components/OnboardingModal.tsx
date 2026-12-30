import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useLearner } from '../context/LearnerContext';
import type { CurrencyCode, LearnerProfile } from '../types';

export function OnboardingModal() {
  const { state, updateProfile, dismissOnboarding } = useLearner();
  const [name, setName] = useState(state.profile.name);
  const [level, setLevel] = useState<LearnerProfile['experienceLevel']>(
    state.profile.experienceLevel,
  );
  const [dailyNew, setDailyNew] = useState(state.profile.dailyNewGoal);
  const [currency, setCurrency] = useState<CurrencyCode>(state.profile.currency);

  if (state.onboardingDismissed || state.profile.onboarded) return null;

  return (
    <div className="backdrop centered" role="dialog" aria-modal="true" aria-labelledby="onboard-title">
      <div className="modal-box" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <span className="pill pill-brand" style={{ marginBottom: 10 }}>
            <Sparkles size={12} /> Personal Study Setup
          </span>
          <h2 id="onboard-title" style={{ margin: 0, fontSize: 21, fontWeight: 800, letterSpacing: '-0.02em' }}>
            Welcome to Marketing Visual Engine
          </h2>
          <p style={{ margin: '6px 0 0', color: 'var(--ink-secondary)', fontSize: 13.5 }}>
            All progress stays privately in this browser — no account, no cloud, no payment card. You can export a JSON backup anytime from Profile.
          </p>
        </div>

        <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <span style={{ fontSize: 12.5, fontWeight: 600 }}>Your name (optional)</span>
          <input
            className="input"
            placeholder="e.g., Rishin"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <div className="grid-2" style={{ gap: 12 }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <span style={{ fontSize: 12.5, fontWeight: 600 }}>Current level</span>
            <select
              className="select"
              value={level}
              onChange={(e) => setLevel(e.target.value as LearnerProfile['experienceLevel'])}
            >
              <option value="beginner">Beginner (Start from foundations)</option>
              <option value="intermediate">Intermediate (Sharpen gaps)</option>
              <option value="advanced">Advanced (Master full-funnel)</option>
            </select>
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <span style={{ fontSize: 12.5, fontWeight: 600 }}>Default currency</span>
            <select
              className="select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            >
              <option value="INR">₹ INR</option>
              <option value="USD">$ USD</option>
            </select>
          </label>
        </div>

        <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 600 }}>
            <span>Daily new-terms goal</span>
            <span className="mono" style={{ color: 'var(--brand)' }}>{dailyNew} terms/day</span>
          </div>
          <input
            type="range"
            min={3}
            max={25}
            step={1}
            value={dailyNew}
            onChange={(e) => setDailyNew(Number(e.target.value))}
          />
        </label>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, paddingTop: 6 }}>
          <button type="button" className="btn btn-ghost" onClick={dismissOnboarding}>
            Skip for now
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              updateProfile({
                name: name.trim(),
                experienceLevel: level,
                dailyNewGoal: dailyNew,
                currency,
                onboarded: true,
              });
              dismissOnboarding();
            }}
          >
            Start Learning
          </button>
        </div>
      </div>
    </div>
  );
}
