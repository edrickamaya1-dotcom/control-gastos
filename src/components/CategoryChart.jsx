import { formatMoney } from '../utils/finance.js';

// Gráfico de barras horizontales hecho solo con CSS (sin librerías).
export default function CategoryChart({ data, total }) {
  if (!data.length) return <p className="empty">Sin gastos en este periodo.</p>;

  return (
    <ul className="chart">
      {data.map(({ category, total: amount }) => {
        const percent = total ? Math.round((amount / total) * 100) : 0;
        return (
          <li key={category}>
            <div className="chart__label">
              <span>{category}</span>
              <span>{formatMoney(amount)} · {percent}%</span>
            </div>
            <div className="chart__track" role="img" aria-label={`${category}: ${percent}% de los gastos`}>
              <div className="chart__bar" style={{ width: `${percent}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
