import { useState } from 'react';
import { CATEGORIES, validateTransaction } from '../utils/finance.js';

const today = () => new Date().toISOString().slice(0, 10);
const emptyForm = (type = 'expense') => ({ type, description: '', amount: '', date: today(), category: CATEGORIES[type][0] });

export default function TransactionForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm());
  const [error, setError] = useState(null);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const changeType = (type) => setForm({ ...form, type, category: CATEGORIES[type][0] });

  const handleSubmit = (e) => {
    e.preventDefault();
    const transaction = { ...form, amount: Number(form.amount), description: form.description.trim() };
    const message = validateTransaction(transaction);
    if (message) {
      setError(message);
      return;
    }
    onAdd(transaction);
    setForm(emptyForm(form.type));
    setError(null);
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="segmented segmented--full" role="group" aria-label="Tipo de movimiento">
        <button type="button" className={form.type === 'expense' ? 'is-active' : ''} onClick={() => changeType('expense')}>Gasto</button>
        <button type="button" className={form.type === 'income' ? 'is-active' : ''} onClick={() => changeType('income')}>Ingreso</button>
      </div>

      <label>
        Descripción
        <input value={form.description} onChange={update('description')} placeholder="Ej. Almuerzo" />
      </label>

      <div className="form__row">
        <label>
          Monto ($)
          <input type="number" min="0" step="0.01" value={form.amount} onChange={update('amount')} placeholder="0.00" />
        </label>
        <label>
          Fecha
          <input type="date" value={form.date} onChange={update('date')} />
        </label>
      </div>

      <label>
        Categoría
        <select value={form.category} onChange={update('category')}>
          {CATEGORIES[form.type].map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>

      {error && <p className="form__error" role="alert">{error}</p>}

      <button type="submit" className="btn">Agregar</button>
    </form>
  );
}
