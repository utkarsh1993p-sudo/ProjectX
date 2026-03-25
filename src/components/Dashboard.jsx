import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from 'lucide-react';
import { CHART_COLORS, monthlyData } from '../data/initialData';

const fmt = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });

function SummaryCard({ icon: Icon, iconClass, label, amount, change, changePositive }) {
  return (
    <div className="summary-card">
      <div className={`icon-wrapper ${iconClass}`}>
        <Icon size={20} />
      </div>
      <div className="card-subtitle">{label}</div>
      <div className="amount">{amount}</div>
      <div className={`change ${changePositive ? 'text-green' : 'text-red'}`}>{change}</div>
    </div>
  );
}

export default function Dashboard({ transactions, goals, investments }) {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const savings = income - expenses;
  const savingsRate = income > 0 ? ((savings / income) * 100).toFixed(1) : 0;

  const portfolioValue = investments.reduce((s, i) => s + i.currentPrice * i.shares, 0);
  const portfolioCost = investments.reduce((s, i) => s + i.buyPrice * i.shares, 0);
  const portfolioGain = portfolioValue - portfolioCost;

  // Expense categories for pie chart
  const expenseByCategory = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    expenseByCategory[t.category] = (expenseByCategory[t.category] || 0) + t.amount;
  });
  const pieData = Object.entries(expenseByCategory)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, value]) => ({ name, value }));

  const recent = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  return (
    <div>
      <div className="page-header">
        <div className="page-header-text">
          <h2>Dashboard</h2>
          <p>Your financial overview for March 2026</p>
        </div>
      </div>

      <div className="summary-grid">
        <SummaryCard
          icon={TrendingUp} iconClass="icon-green"
          label="Total Income" amount={fmt(income)}
          change={`+${savingsRate}% savings rate`} changePositive={true}
        />
        <SummaryCard
          icon={TrendingDown} iconClass="icon-red"
          label="Total Expenses" amount={fmt(expenses)}
          change={`${((expenses / income) * 100).toFixed(1)}% of income`} changePositive={false}
        />
        <SummaryCard
          icon={PiggyBank} iconClass="icon-blue"
          label="Net Savings" amount={fmt(savings)}
          change={savings >= 0 ? 'On track this month' : 'Over budget'} changePositive={savings >= 0}
        />
        <SummaryCard
          icon={Wallet} iconClass="icon-purple"
          label="Portfolio Value" amount={fmt(portfolioValue)}
          change={`${portfolioGain >= 0 ? '+' : ''}${fmt(portfolioGain)} total gain`} changePositive={portfolioGain >= 0}
        />
      </div>

      <div className="chart-grid">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Income vs Expenses</div>
              <div className="card-subtitle">Last 6 months</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData} barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => '$' + (v/1000) + 'k'} />
              <Tooltip formatter={(v) => fmt(v)} contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.12)' }} />
              <Legend wrapperStyle={{ fontSize: 13 }} />
              <Bar dataKey="income" name="Income" fill="#4ade80" radius={[4,4,0,0]} />
              <Bar dataKey="expenses" name="Expenses" fill="#f87171" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Spending Breakdown</div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {pieData.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => fmt(v)} contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.12)' }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ marginTop: 4 }}>
            {pieData.map((item, i) => (
              <div key={i} className="legend-item">
                <div className="category-dot" style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} />
                <span>{item.name}</span>
                <span className="legend-value">{fmt(item.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="chart-grid">
        <div className="card">
          <div className="card-header">
            <div className="card-title">Recent Transactions</div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {recent.map(t => (
                <tr key={t.id}>
                  <td className="text-sm text-muted">{t.date}</td>
                  <td className="font-semibold">{t.description}</td>
                  <td><span className="badge" style={{ background: '#f3f4f6', color: '#6b7280' }}>{t.category}</span></td>
                  <td style={{ textAlign: 'right' }}>
                    <span className={t.type === 'income' ? 'text-green font-semibold' : 'text-red font-semibold'}>
                      {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Savings Goals</div>
          </div>
          {goals.map(g => {
            const pct = Math.min(100, (g.saved / g.target) * 100);
            return (
              <div key={g.id} style={{ marginBottom: 18 }}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span style={{ fontSize: 20 }}>{g.icon}</span>
                    <span className="font-semibold text-sm">{g.name}</span>
                  </div>
                  <span className="text-sm text-muted">{pct.toFixed(0)}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%`, background: g.color }} />
                </div>
                <div className="flex justify-between mt-2">
                  <span className="text-xs text-muted">{fmt(g.saved)} saved</span>
                  <span className="text-xs text-muted">Goal: {fmt(g.target)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
