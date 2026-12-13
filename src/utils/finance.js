// Funciones puras de cálculo (sin React), fáciles de probar.

export const CATEGORIES = {
  income: ['Salario', 'Trabajo independiente', 'Ventas', 'Otros ingresos'],
  expense: ['Comida', 'Transporte', 'Vivienda', 'Servicios', 'Educación', 'Salud', 'Entretenimiento', 'Otros gastos'],
};

/** Formatea un número como dólares: 1234.5 → "$1,234.50" */
export function formatMoney(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

/** Devuelve "AAAA-MM" de una fecha "AAAA-MM-DD" */
export function monthKey(date) {
  return date.slice(0, 7);
}

/** Filtra movimientos por mes ("AAAA-MM") o devuelve todos si month es "all" */
export function filterByMonth(transactions, month) {
  if (month === 'all') return transactions;
  return transactions.filter((t) => monthKey(t.date) === month);
}

/** Calcula total de ingresos, gastos y balance */
export function getTotals(transactions) {
  const income = transactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const expense = transactions.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  return { income, expense, balance: income - expense };
}

/** Agrupa los gastos por categoría, ordenados de mayor a menor */
export function expensesByCategory(transactions) {
  const groups = {};
  for (const t of transactions) {
    if (t.type !== 'expense') continue;
    groups[t.category] = (groups[t.category] || 0) + t.amount;
  }
  return Object.entries(groups)
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);
}

/** Lista de meses disponibles en los movimientos, del más reciente al más antiguo */
export function availableMonths(transactions) {
  return [...new Set(transactions.map((t) => monthKey(t.date)))].sort().reverse();
}

/** Convierte los movimientos a texto CSV para descargar */
export function toCSV(transactions) {
  const header = 'Fecha,Tipo,Categoría,Descripción,Monto';
  const escape = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const rows = transactions.map((t) =>
    [t.date, t.type === 'income' ? 'Ingreso' : 'Gasto', t.category, t.description, t.amount.toFixed(2)].map(escape).join(','),
  );
  return [header, ...rows].join('\n');
}

/** Valida los datos de un nuevo movimiento. Devuelve un mensaje de error o null. */
export function validateTransaction({ description, amount, date, category }) {
  if (!description || description.trim().length < 2) return 'Escribe una descripción (mínimo 2 caracteres).';
  if (!Number.isFinite(amount) || amount <= 0) return 'El monto debe ser mayor a 0.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) return 'Elige una fecha válida.';
  if (!category) return 'Elige una categoría.';
  return null;
}
