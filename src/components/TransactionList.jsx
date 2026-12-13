import { formatMoney } from '../utils/finance.js';

export default function TransactionList({ transactions, onDelete }) {
  if (!transactions.length) {
    return <p className="empty">Todavía no hay movimientos en este periodo.</p>;
  }

  const sorted = [...transactions].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <ul className="list">
      {sorted.map((t) => (
        <li key={t.id} className="list__item">
          <div>
            <strong>{t.description}</strong>
            <small>{t.category} · {new Date(`${t.date}T12:00`).toLocaleDateString('es-SV')}</small>
          </div>
          <div className="list__right">
            <span className={t.type}>{t.type === 'income' ? '+' : '−'}{formatMoney(t.amount)}</span>
            <button className="btn btn--icon btn--small" onClick={() => onDelete(t.id)} aria-label={`Eliminar ${t.description}`}>Eliminar</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
