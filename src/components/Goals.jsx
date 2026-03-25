import { useState } from 'react';
import { Plus, Trash2, PlusCircle } from 'lucide-react';
import { GOAL_ICONS } from '../data/initialData';

const fmt = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 0 });

function GoalModal({ onAdd, onClose }) {
  const [form, setForm] = useState({ name: '', icon: '🎯', target: '', saved: '', deadline: '', color: '#4ade80' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.target) return;
    onAdd({ ...form, target: parseFloat(form.target), saved: parseFloat(form.saved) || 0, id: Date.now() });
    onClose();
  };

  const COLORS = ['#4ade80', '#60a5fa', '#f472b6', '#fb923c', '#a78bfa', '#34d399', '#fbbf24', '#f87171'];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>New Savings Goal</h3>
          <button className="btn-icon" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Choose Icon</label>
            <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
              {GOAL_ICONS.map(icon => (
                <button
                  key={icon} type="button"
                  onClick={() => set('icon', icon)}
                  style={{
                    width: 40, height: 40, borderRadius: 8, border: form.icon === icon ? '2px solid #4ade80' : '1.5px solid #e5e7eb',
                    background: form.icon === icon ? '#f0fdf4' : 'white', fontSize: 20, cursor: 'pointer'
                  }}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
          <div className="form-group">
            <label>Goal Name</label>
            <input type="text" placeholder="e.g. Emergency Fund" value={form.name} onChange={e => set('name', e.target.value)} required />
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label>Target Amount ($)</label>
              <input type="number" min="1" placeholder="10000" value={form.target} onChange={e => set('target', e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Already Saved ($)</label>
              <input type="number" min="0" placeholder="0" value={form.saved} onChange={e => set('saved', e.target.value)} />
            </div>
          </div>
          <div className="form-group">
            <label>Target Date</label>
            <input type="date" value={form.deadline} onChange={e => set('deadline', e.target.value)} />
          </div>
          <div className="form-group">
            <label>Color</label>
            <div className="flex gap-2">
              {COLORS.map(c => (
                <button
                  key={c} type="button"
                  onClick={() => set('color', c)}
                  style={{
                    width: 28, height: 28, borderRadius: '50%', border: form.color === c ? '3px solid #1a1a2e' : '2px solid transparent',
                    background: c, cursor: 'pointer'
                  }}
                />
              ))}
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Create Goal</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ContributeModal({ goal, onContribute, onClose }) {
  const [amount, setAmount] = useState('');
  const remaining = goal.target - goal.saved;

  const handleSubmit = (e) => {
    e.preventDefault();
    const val = parseFloat(amount);
    if (!val || val <= 0) return;
    onContribute(goal.id, Math.min(val, remaining));
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} style={{ width: 380 }}>
        <div className="modal-header">
          <h3>Add to {goal.name}</h3>
          <button className="btn-icon" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Amount to add ($)</label>
            <input type="number" min="1" max={remaining} placeholder={`Max: ${fmt(remaining)}`} value={amount} onChange={e => setAmount(e.target.value)} autoFocus required />
          </div>
          <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 8 }}>
            Remaining to goal: <strong>{fmt(remaining)}</strong>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Add Funds</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Goals({ goals, setGoals }) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [contributeGoal, setContributeGoal] = useState(null);

  const totalSaved = goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = goals.reduce((s, g) => s + g.target, 0);
  const completed = goals.filter(g => g.saved >= g.target).length;

  const addGoal = (g) => setGoals(prev => [...prev, g]);
  const deleteGoal = (id) => setGoals(prev => prev.filter(g => g.id !== id));
  const contribute = (id, amount) => setGoals(prev => prev.map(g => g.id === id ? { ...g, saved: Math.min(g.target, g.saved + amount) } : g));

  const daysUntil = (deadline) => {
    if (!deadline) return null;
    const days = Math.ceil((new Date(deadline) - new Date()) / 86400000);
    return days;
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-text">
          <h2>Savings Goals</h2>
          <p>Track progress toward your financial milestones</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={16} /> New Goal
        </button>
      </div>

      <div className="summary-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="summary-card">
          <div className="card-subtitle">Total Saved</div>
          <div className="amount text-green">{fmt(totalSaved)}</div>
          <div className="change">Across {goals.length} goals</div>
        </div>
        <div className="summary-card">
          <div className="card-subtitle">Total Target</div>
          <div className="amount">{fmt(totalTarget)}</div>
          <div className="change">{fmt(totalTarget - totalSaved)} remaining</div>
        </div>
        <div className="summary-card">
          <div className="card-subtitle">Goals Completed</div>
          <div className="amount text-purple">{completed}</div>
          <div className="change">of {goals.length} goals achieved</div>
        </div>
      </div>

      {goals.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-icon">🎯</div>
            <p>No savings goals yet. Start building toward your dreams!</p>
            <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
              <Plus size={16} /> Create First Goal
            </button>
          </div>
        </div>
      ) : (
        <div className="goals-grid">
          {goals.map(g => {
            const pct = Math.min(100, (g.saved / g.target) * 100);
            const days = daysUntil(g.deadline);
            const done = g.saved >= g.target;
            return (
              <div key={g.id} className="goal-card">
                <div className="flex justify-between items-start">
                  <div className="goal-icon">{g.icon}</div>
                  <button className="btn-icon btn-danger btn-sm" onClick={() => deleteGoal(g.id)}>
                    <Trash2 size={13} />
                  </button>
                </div>
                <div className="goal-name">{g.name}</div>
                {g.deadline && (
                  <div className="goal-deadline">
                    {done ? '✅ Goal reached!' : days !== null ? (days > 0 ? `${days} days left` : 'Overdue') : ''}
                    {g.deadline && !done ? ` · Due ${g.deadline}` : ''}
                  </div>
                )}
                <div className="goal-percent" style={{ color: done ? '#16a34a' : '#1a1a2e' }}>
                  {pct.toFixed(0)}%
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%`, background: done ? '#16a34a' : g.color }} />
                </div>
                <div className="goal-amounts">
                  <span>{fmt(g.saved)} saved</span>
                  <span>of {fmt(g.target)}</span>
                </div>
                {!done && (
                  <div className="goal-actions">
                    <button className="btn btn-primary btn-sm w-full" onClick={() => setContributeGoal(g)}>
                      <PlusCircle size={13} /> Add Funds
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {showAddModal && <GoalModal onAdd={addGoal} onClose={() => setShowAddModal(false)} />}
      {contributeGoal && <ContributeModal goal={contributeGoal} onContribute={contribute} onClose={() => setContributeGoal(null)} />}
    </div>
  );
}
