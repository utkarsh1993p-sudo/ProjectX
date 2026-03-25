import { useState } from 'react';
import { Plus, Trash2, Search, Filter } from 'lucide-react';
import { CATEGORIES } from '../data/initialData';

const fmt = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2 });

function AddTransactionModal({ onAdd, onClose }) {
  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    description: '',
    type: 'expense',
    category: '',
    amount: '',
  });

  const categories = CATEGORIES[form.type] || [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.description || !form.amount || !form.category) return;
    onAdd({
      ...form,
      amount: parseFloat(form.amount),
      id: Date.now(),
    });
    onClose();
  };

  const set = (k, v) => setForm(f => ({ ...f, [k]: v, ...(k === 'type' ? { category: '' } : {}) }));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Add Transaction</h3>
          <button className="btn-icon" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Type</label>
            <div className="flex gap-2">
              {['income', 'expense'].map(t => (
                <button
                  key={t} type="button"
                  className={`btn flex-1 ${form.type === t ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => set('type', t)}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label>Date</label>
              <input type="date" value={form.date} onChange={e => set('date', e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Amount ($)</label>
              <input type="number" min="0.01" step="0.01" placeholder="0.00" value={form.amount} onChange={e => set('amount', e.target.value)} required />
            </div>
          </div>
          <div className="form-group">
            <label>Description</label>
            <input type="text" placeholder="e.g. Monthly Salary" value={form.description} onChange={e => set('description', e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Category</label>
            <select value={form.category} onChange={e => set('category', e.target.value)} required>
              <option value="">Select category...</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Add Transaction</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Budget({ transactions, setTransactions }) {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');

  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  const filtered = transactions
    .filter(t => filterType === 'all' || t.type === filterType)
    .filter(t =>
      t.description.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const addTransaction = (t) => setTransactions(prev => [t, ...prev]);
  const deleteTransaction = (id) => setTransactions(prev => prev.filter(t => t.id !== id));

  return (
    <div>
      <div className="page-header">
        <div className="page-header-text">
          <h2>Budget & Transactions</h2>
          <p>Track your income and spending</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={16} /> Add Transaction
        </button>
      </div>

      <div className="summary-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="summary-card">
          <div className="card-subtitle">Total Income</div>
          <div className="amount text-green">{fmt(income)}</div>
          <div className="change">{transactions.filter(t => t.type === 'income').length} transactions</div>
        </div>
        <div className="summary-card">
          <div className="card-subtitle">Total Expenses</div>
          <div className="amount text-red">{fmt(expenses)}</div>
          <div className="change">{transactions.filter(t => t.type === 'expense').length} transactions</div>
        </div>
        <div className="summary-card">
          <div className="card-subtitle">Net Balance</div>
          <div className={`amount ${income - expenses >= 0 ? 'text-green' : 'text-red'}`}>{fmt(income - expenses)}</div>
          <div className="change">{income > 0 ? `${(((income - expenses) / income) * 100).toFixed(1)}% savings rate` : '-'}</div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center gap-3 mb-4" style={{ flexWrap: 'wrap' }}>
          <div className="flex items-center gap-2" style={{ flex: 1, minWidth: 200 }}>
            <Search size={16} color="#9ca3af" />
            <input
              style={{ border: 'none', outline: 'none', fontSize: 14, width: '100%', color: '#374151' }}
              placeholder="Search transactions..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="tabs" style={{ marginBottom: 0 }}>
            {['all', 'income', 'expense'].map(f => (
              <button key={f} className={`tab ${filterType === f ? 'active' : ''}`} onClick={() => setFilterType(f)}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">💳</div>
            <p>No transactions found</p>
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              <Plus size={16} /> Add your first transaction
            </button>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id}>
                  <td className="text-sm text-muted" style={{ whiteSpace: 'nowrap' }}>{t.date}</td>
                  <td className="font-semibold">{t.description}</td>
                  <td><span style={{ background: '#f3f4f6', color: '#6b7280', padding: '2px 8px', borderRadius: 4, fontSize: 12 }}>{t.category}</span></td>
                  <td><span className={`badge badge-${t.type}`}>{t.type}</span></td>
                  <td style={{ textAlign: 'right' }}>
                    <span className={t.type === 'income' ? 'text-green font-semibold' : 'text-red font-semibold'}>
                      {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
                    </span>
                  </td>
                  <td>
                    <button className="btn-icon btn-danger" onClick={() => deleteTransaction(t.id)} title="Delete">
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <AddTransactionModal onAdd={addTransaction} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
