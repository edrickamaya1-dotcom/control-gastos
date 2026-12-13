import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  getTotals, expensesByCategory, filterByMonth, availableMonths, toCSV, validateTransaction, formatMoney,
} from '../src/utils/finance.js';

const data = [
  { id: '1', type: 'income', category: 'Salario', description: 'Pago', amount: 800, date: '2026-11-30' },
  { id: '2', type: 'expense', category: 'Comida', description: 'Súper', amount: 120.5, date: '2026-12-02' },
  { id: '3', type: 'expense', category: 'Transporte', description: 'Bus', amount: 20, date: '2026-12-03' },
  { id: '4', type: 'expense', category: 'Comida', description: 'Pupusas "El Rincón"', amount: 9.5, date: '2026-12-05' },
];

test('calcula ingresos, gastos y balance', () => {
  assert.deepEqual(getTotals(data), { income: 800, expense: 150, balance: 650 });
});

test('agrupa gastos por categoría de mayor a menor', () => {
  assert.deepEqual(expensesByCategory(data), [
    { category: 'Comida', total: 130 },
    { category: 'Transporte', total: 20 },
  ]);
});

test('filtra por mes y lista los meses disponibles', () => {
  assert.equal(filterByMonth(data, '2026-12').length, 3);
  assert.equal(filterByMonth(data, 'all').length, 4);
  assert.deepEqual(availableMonths(data), ['2026-12', '2026-11']);
});

test('genera CSV escapando comillas', () => {
  const csv = toCSV(data).split('\n');
  assert.equal(csv.length, 5);
  assert.ok(csv[4].includes('"Pupusas ""El Rincón"""'));
});

test('valida movimientos', () => {
  const ok = { description: 'Almuerzo', amount: 5, date: '2026-12-10', category: 'Comida' };
  assert.equal(validateTransaction(ok), null);
  assert.match(validateTransaction({ ...ok, amount: 0 }), /monto/);
  assert.match(validateTransaction({ ...ok, description: '' }), /descripción/);
  assert.match(validateTransaction({ ...ok, date: '' }), /fecha/);
});

test('formatea dinero en dólares', () => {
  assert.equal(formatMoney(1234.5), '$1,234.50');
});
