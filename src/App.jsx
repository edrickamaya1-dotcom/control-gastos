import { useMemo, useState } from 'react';
import { useLocalStorage } from './useLocalStorage.js';
import { availableMonths, expensesByCategory, filterByMonth, getTotals, toCSV } from './utils/finance.js';
import { sampleTransactions } from './sampleData.js';
import Summary from './components/Summary.jsx';
import TransactionForm from './components/TransactionForm.jsx';
import TransactionList from './components/TransactionList.jsx';
import CategoryChart from './components/CategoryChart.jsx';

export default function App() {
  const [transactions, setTransactions] = useLocalStorage('mis-finanzas:transactions', sampleTransactions);
  const [theme, setTheme] = useLocalStorage('mis-finanzas:theme', 'light');
  const [month, setMonth] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  const months = useMemo(() => availableMonths(transactions), [transactions]);
  const visible = useMemo(() => filterByMonth(transactions, month), [transactions, month]);
  const totals = useMemo(() => getTotals(visible), [visible]);
  const byCategory = useMemo(() => expensesByCategory(visible), [visible]);
  const listed = typeFilter === 'all' ? visible : visible.filter((t) => t.type === typeFilter);

  const addTransaction = (transaction) => {
    setTransactions((prev) => [{ ...transaction, id: crypto.randomUUID() }, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const exportCSV = () => {
    const blob = new Blob(['﻿' + toCSV(visible)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `movimientos-${month}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const resetData = () => {
    if (confirm('¿Borrar todos los movimientos y empezar de cero?')) setTransactions([]);
  };

  const monthLabel = (key) =>
    new Date(`${key}-15`).toLocaleDateString('es-SV', { month: 'long', year: 'numeric' });

  return (
    <div className="app" data-theme={theme}>
      <header className="topbar">
        <div className="container topbar__inner">
          <h1><span className="logo" aria-hidden="true">$</span> Mis Finanzas</h1>
          <button
            className="btn btn--icon"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label="Cambiar tema"
          >
            {theme === 'light' ? 'Oscuro' : 'Claro'}
          </button>
        </div>
      </header>

      <main className="container">
        <div className="toolbar">
          <label>
            Mes:{' '}
            <select value={month} onChange={(e) => setMonth(e.target.value)}>
              <option value="all">Todos</option>
              {months.map((m) => (
                <option key={m} value={m}>{monthLabel(m)}</option>
              ))}
            </select>
          </label>
          <div className="toolbar__actions">
            <button className="btn btn--ghost" onClick={exportCSV} disabled={!visible.length}>Exportar CSV</button>
            <button className="btn btn--ghost" onClick={resetData}>Borrar todo</button>
          </div>
        </div>

        <Summary totals={totals} />

        <div className="layout">
          <section className="card">
            <h2>Nuevo movimiento</h2>
            <TransactionForm onAdd={addTransaction} />
          </section>

          <section className="card">
            <h2>Gastos por categoría</h2>
            <CategoryChart data={byCategory} total={totals.expense} />
          </section>
        </div>

        <section className="card">
          <div className="card__head">
            <h2>Movimientos</h2>
            <div className="segmented" role="group" aria-label="Filtrar por tipo">
              {[['all', 'Todos'], ['income', 'Ingresos'], ['expense', 'Gastos']].map(([value, label]) => (
                <button key={value} className={typeFilter === value ? 'is-active' : ''} onClick={() => setTypeFilter(value)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <TransactionList transactions={listed} onDelete={deleteTransaction} />
        </section>
      </main>

      <footer className="footer container">
        Tus datos se guardan solo en este navegador · Hecho por{' '}
        <a href="https://github.com/edrickamaya1-dotcom" target="_blank" rel="noreferrer">Edrick Amaya</a>
      </footer>
    </div>
  );
}
