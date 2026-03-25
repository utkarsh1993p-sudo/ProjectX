import { useState } from 'react';
import { Plus, Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { INVESTMENT_TYPES, CHART_COLORS } from '../data/initialData';

const fmt = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtK = (n) => n >= 1000 ? '$' + (n / 1000).toFixed(1) + 'k' : '$' + n.toFixed(0);

function AddInvestmentModal({ onAdd, onClose }) {
  const [form, setForm] = useState({ name: '', ticker: '', type: 'Stocks', shares: '', buyPrice: '', currentPrice: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.shares || !form.buyPrice || !form.currentPrice) return;
    onAdd({
      ...form,
      shares: parseFloat(form.shares),
      buyPrice: parseFloat(form.buyPrice),
      currentPrice: parseFloat(form.currentPrice),
      quantity: parseFloat(form.shares),
      id: Date.now(),
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Add Investment</h3>
          <button className="btn-icon" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Asset Name</label>
              <input type="text" placeholder="e.g. Apple Inc." value={form.name} onChange={e => set('name', e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Ticker Symbol</label>
              <input type="text" placeholder="e.g. AAPL" value={form.ticker} onChange={e => set('ticker', e.target.value.toUpperCase())} />
            </div>
          </div>
          <div className="form-group">
            <label>Asset Type</label>
            <select value={form.type} onChange={e => set('type', e.target.value)}>
              {INVESTMENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label>Shares / Units</label>
              <input type="number" min="0.0001" step="any" placeholder="10" value={form.shares} onChange={e => set('shares', e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Buy Price ($)</label>
              <input type="number" min="0.01" step="any" placeholder="150.00" value={form.buyPrice} onChange={e => set('buyPrice', e.target.value)} required />
            </div>
          </div>
          <div className="form-group">
            <label>Current Price ($)</label>
            <input type="number" min="0.01" step="any" placeholder="175.00" value={form.currentPrice} onChange={e => set('currentPrice', e.target.value)} required />
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Add Investment</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Investments({ investments, setInvestments }) {
  const [showModal, setShowModal] = useState(false);

  const totalValue = investments.reduce((s, i) => s + i.currentPrice * i.shares, 0);
  const totalCost = investments.reduce((s, i) => s + i.buyPrice * i.shares, 0);
  const totalGain = totalValue - totalCost;
  const gainPct = totalCost > 0 ? ((totalGain / totalCost) * 100) : 0;

  // Allocation by type
  const byType = {};
  investments.forEach(i => {
    byType[i.type] = (byType[i.type] || 0) + i.currentPrice * i.shares;
  });
  const pieData = Object.entries(byType).map(([name, value]) => ({ name, value }));

  const addInvestment = (inv) => setInvestments(prev => [...prev, inv]);
  const deleteInvestment = (id) => setInvestments(prev => prev.filter(i => i.id !== id));

  return (
    <div>
      <div className="page-header">
        <div className="page-header-text">
          <h2>Investment Portfolio</h2>
          <p>Monitor your assets and returns</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={16} /> Add Investment
        </button>
      </div>

      <div className="summary-grid">
        <div className="summary-card">
          <div className="icon-wrapper icon-blue"><TrendingUp size={20} /></div>
          <div className="card-subtitle">Portfolio Value</div>
          <div className="amount">{fmt(totalValue)}</div>
        </div>
        <div className="summary-card">
          <div className="card-subtitle">Total Invested</div>
          <div className="amount">{fmt(totalCost)}</div>
          <div className="change">{investments.length} positions</div>
        </div>
        <div className="summary-card">
          <div className="card-subtitle">Total Gain/Loss</div>
          <div className={`amount ${totalGain >= 0 ? 'text-green' : 'text-red'}`}>
            {totalGain >= 0 ? '+' : ''}{fmt(totalGain)}
          </div>
          <div className={`change ${gainPct >= 0 ? 'text-green' : 'text-red'}`}>
            {gainPct >= 0 ? '+' : ''}{gainPct.toFixed(2)}% overall
          </div>
        </div>
        <div className="summary-card">
          <div className="card-subtitle">Asset Types</div>
          <div className="amount text-purple">{Object.keys(byType).length}</div>
          <div className="change">Diversified portfolio</div>
        </div>
      </div>

      <div className="portfolio-grid">
        <div className="card">
          <div className="card-header">
            <div className="card-title">Holdings</div>
          </div>
          {investments.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📈</div>
              <p>No investments yet</p>
              <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                <Plus size={16} /> Add your first investment
              </button>
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Asset</th>
                  <th>Type</th>
                  <th style={{ textAlign: 'right' }}>Shares</th>
                  <th style={{ textAlign: 'right' }}>Avg Buy</th>
                  <th style={{ textAlign: 'right' }}>Current</th>
                  <th style={{ textAlign: 'right' }}>Value</th>
                  <th style={{ textAlign: 'right' }}>Gain/Loss</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {investments.map(inv => {
                  const value = inv.currentPrice * inv.shares;
                  const cost = inv.buyPrice * inv.shares;
                  const gain = value - cost;
                  const gainP = ((gain / cost) * 100);
                  return (
                    <tr key={inv.id}>
                      <td>
                        <div className="font-semibold">{inv.ticker || inv.name}</div>
                        <div className="text-xs text-muted">{inv.name}</div>
                      </td>
                      <td><span style={{ background: '#f3f4f6', color: '#6b7280', padding: '2px 7px', borderRadius: 4, fontSize: 12 }}>{inv.type}</span></td>
                      <td style={{ textAlign: 'right' }} className="text-sm">{inv.shares}</td>
                      <td style={{ textAlign: 'right' }} className="text-sm">{fmt(inv.buyPrice)}</td>
                      <td style={{ textAlign: 'right' }} className="text-sm">{fmt(inv.currentPrice)}</td>
                      <td style={{ textAlign: 'right' }} className="font-semibold">{fmtK(value)}</td>
                      <td style={{ textAlign: 'right' }}>
                        <div className={gain >= 0 ? 'stock-gain' : 'stock-loss'}>
                          {gain >= 0 ? '+' : ''}{fmt(gain)}
                        </div>
                        <div className={`text-xs ${gain >= 0 ? 'text-green' : 'text-red'}`}>
                          {gainP >= 0 ? '+' : ''}{gainP.toFixed(2)}%
                        </div>
                      </td>
                      <td>
                        <button className="btn-icon btn-danger" onClick={() => deleteInvestment(inv.id)}>
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Asset Allocation</div>
          </div>
          {pieData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                    {pieData.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={(v) => fmt(v)} contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.12)' }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ marginTop: 8 }}>
                {pieData.map((item, i) => (
                  <div key={i} className="legend-item">
                    <div className="category-dot" style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} />
                    <span>{item.name}</span>
                    <span className="text-xs text-muted" style={{ marginLeft: 4 }}>
                      {totalValue > 0 ? `${((item.value / totalValue) * 100).toFixed(1)}%` : ''}
                    </span>
                    <span className="legend-value">{fmtK(item.value)}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state" style={{ padding: '32px 20px' }}>
              <div className="empty-icon">📊</div>
              <p>No data to display</p>
            </div>
          )}
        </div>
      </div>

      {showModal && <AddInvestmentModal onAdd={addInvestment} onClose={() => setShowModal(false)} />}
    </div>
  );
}
