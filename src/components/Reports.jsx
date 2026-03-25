import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { CHART_COLORS, monthlyData } from '../data/initialData';

const fmt = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 0 });
const fmtPct = (n) => n.toFixed(1) + '%';

export default function Reports({ transactions, investments }) {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const savings = income - expenses;

  // Income by category
  const incomeByCategory = {};
  transactions.filter(t => t.type === 'income').forEach(t => {
    incomeByCategory[t.category] = (incomeByCategory[t.category] || 0) + t.amount;
  });

  // Expense by category
  const expenseByCategory = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    expenseByCategory[t.category] = (expenseByCategory[t.category] || 0) + t.amount;
  });

  const expensePie = Object.entries(expenseByCategory).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
  const incomePie = Object.entries(incomeByCategory).map(([name, value]) => ({ name, value }));

  // Net worth trend (simulated)
  const netWorthTrend = monthlyData.map((m, i) => ({
    month: m.month,
    netWorth: 45000 + i * 2200 + (m.income - m.expenses) * 0.8,
    savings: m.income - m.expenses,
  }));

  const portfolioValue = investments.reduce((s, i) => s + i.currentPrice * i.shares, 0);
  const totalAssets = portfolioValue + savings;

  return (
    <div>
      <div className="page-header">
        <div className="page-header-text">
          <h2>Reports & Analytics</h2>
          <p>Deep dive into your financial data</p>
        </div>
      </div>

      {/* Net Worth Trend */}
      <div className="card mb-4">
        <div className="card-header">
          <div>
            <div className="card-title">Net Worth Trend</div>
            <div className="card-subtitle">Estimated trajectory over 6 months</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="text-sm text-muted">Current Net Worth</div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{fmt(netWorthTrend[netWorthTrend.length - 1].netWorth)}</div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={netWorthTrend}>
            <defs>
              <linearGradient id="netWorthGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4ade80" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#4ade80" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => '$' + (v / 1000).toFixed(0) + 'k'} />
            <Tooltip formatter={(v) => fmt(v)} contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.12)' }} />
            <Area type="monotone" dataKey="netWorth" name="Net Worth" stroke="#4ade80" strokeWidth={2.5} fill="url(#netWorthGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-grid">
        {/* Expense Breakdown */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Expense Breakdown</div>
            <div className="card-subtitle">This month</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={expensePie} layout="vertical" barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => '$' + v} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#374151' }} axisLine={false} tickLine={false} width={100} />
              <Tooltip formatter={(v) => fmt(v)} contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.12)' }} />
              <Bar dataKey="value" name="Amount" fill="#f87171" radius={[0, 4, 4, 0]}>
                {expensePie.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Income Sources */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Income Sources</div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={incomePie} cx="50%" cy="50%" outerRadius={75} dataKey="value" paddingAngle={3}>
                {incomePie.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={(v) => fmt(v)} contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.12)' }} />
            </PieChart>
          </ResponsiveContainer>
          <div>
            {incomePie.map((item, i) => (
              <div key={i} className="legend-item">
                <div className="category-dot" style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} />
                <span>{item.name}</span>
                <span className="text-xs text-muted" style={{ marginLeft: 4 }}>
                  {income > 0 ? fmtPct((item.value / income) * 100) : ''}
                </span>
                <span className="legend-value">{fmt(item.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly comparison table */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">Monthly Summary</div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Month</th>
              <th style={{ textAlign: 'right' }}>Income</th>
              <th style={{ textAlign: 'right' }}>Expenses</th>
              <th style={{ textAlign: 'right' }}>Savings</th>
              <th style={{ textAlign: 'right' }}>Savings Rate</th>
            </tr>
          </thead>
          <tbody>
            {monthlyData.map(m => {
              const s = m.income - m.expenses;
              const rate = ((s / m.income) * 100);
              return (
                <tr key={m.month}>
                  <td className="font-semibold">{m.month} 2026</td>
                  <td style={{ textAlign: 'right' }} className="text-green font-semibold">{fmt(m.income)}</td>
                  <td style={{ textAlign: 'right' }} className="text-red">{fmt(m.expenses)}</td>
                  <td style={{ textAlign: 'right' }} className={s >= 0 ? 'text-green font-semibold' : 'text-red'}>
                    {s >= 0 ? '+' : ''}{fmt(s)}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <span className={`badge ${rate >= 20 ? 'badge-income' : rate >= 10 ? 'badge-saving' : 'badge-expense'}`}>
                      {fmtPct(rate)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
