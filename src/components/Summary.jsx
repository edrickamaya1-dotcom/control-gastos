import { formatMoney } from '../utils/finance.js';

export default function Summary({ totals }) {
  const items = [
    { label: 'Ingresos', value: totals.income, className: 'income', icon: '⬆️' },
    { label: 'Gastos', value: totals.expense, className: 'expense', icon: '⬇️' },
    { label: 'Balance', value: totals.balance, className: totals.balance >= 0 ? 'income' : 'expense', icon: '⚖️' },
  ];

  return (
    <section className="summary" aria-label="Resumen">
      {items.map((item) => (
        <article key={item.label} className="summary__item">
          <span>{item.icon} {item.label}</span>
          <strong className={item.className}>{formatMoney(item.value)}</strong>
        </article>
      ))}
    </section>
  );
}
