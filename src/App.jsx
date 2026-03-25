import { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Budget from './components/Budget';
import Goals from './components/Goals';
import Investments from './components/Investments';
import Reports from './components/Reports';
import { sampleTransactions, sampleGoals, sampleInvestments } from './data/initialData';

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [transactions, setTransactions] = useState(sampleTransactions);
  const [goals, setGoals] = useState(sampleGoals);
  const [investments, setInvestments] = useState(sampleInvestments);

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard transactions={transactions} goals={goals} investments={investments} />;
      case 'budget':
        return <Budget transactions={transactions} setTransactions={setTransactions} />;
      case 'goals':
        return <Goals goals={goals} setGoals={setGoals} />;
      case 'investments':
        return <Investments investments={investments} setInvestments={setInvestments} />;
      case 'reports':
        return <Reports transactions={transactions} investments={investments} />;
      default:
        return null;
    }
  };

  return (
    <div className="app">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
