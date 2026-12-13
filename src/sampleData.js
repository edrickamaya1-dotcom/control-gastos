// Datos de ejemplo para que la app no aparezca vacía la primera vez.
// Las fechas se calculan relativas al mes actual.
const today = new Date();
const day = (monthsAgo, d) => {
  const date = new Date(today.getFullYear(), today.getMonth() - monthsAgo, d);
  return date.toISOString().slice(0, 10);
};

export const sampleTransactions = [
  { id: 's1', type: 'income', category: 'Salario', description: 'Pago quincenal', amount: 450, date: day(0, 1) },
  { id: 's2', type: 'expense', category: 'Comida', description: 'Supermercado', amount: 85.4, date: day(0, 2) },
  { id: 's3', type: 'expense', category: 'Transporte', description: 'Pasajes de bus', amount: 18, date: day(0, 3) },
  { id: 's4', type: 'expense', category: 'Servicios', description: 'Internet', amount: 30, date: day(0, 5) },
  { id: 's5', type: 'income', category: 'Trabajo independiente', description: 'Página web para cliente', amount: 150, date: day(0, 7) },
  { id: 's6', type: 'expense', category: 'Educación', description: 'Curso en línea', amount: 12.99, date: day(0, 8) },
  { id: 's7', type: 'expense', category: 'Entretenimiento', description: 'Cine', amount: 9, date: day(0, 9) },
  { id: 's8', type: 'income', category: 'Salario', description: 'Pago quincenal', amount: 450, date: day(1, 15) },
  { id: 's9', type: 'expense', category: 'Vivienda', description: 'Alquiler', amount: 200, date: day(1, 1) },
  { id: 's10', type: 'expense', category: 'Comida', description: 'Supermercado', amount: 92.1, date: day(1, 10) },
];
