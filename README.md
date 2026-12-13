# Mis Finanzas

App web para llevar las cuentas personales: anotas lo que entra y lo que sale, y te dice cuánto te queda
en el mes y en qué se te va el dinero.

![Captura de la app](docs/screenshot.jpg)

Demo: _pendiente_

## Qué hace

- Registra ingresos y gastos con descripción, monto, fecha y categoría.
- Muestra el total de ingresos, gastos y el balance.
- Muestra un gráfico de gastos por categoría con porcentajes.
- Filtra por mes y por tipo de movimiento.
- Exporta a CSV, que se abre bien en Excel con tildes incluidas gracias al BOM de UTF-8.
- Tiene tema claro y oscuro.

Los datos se guardan en el `localStorage` del navegador. No hay servidor ni cuentas de usuario.

## Stack

React 19 y Vite. No usa librerías de gráficos ni de estilos: el gráfico de barras es CSS.

## Correr en local

```bash
git clone https://github.com/edrickamaya1-dotcom/control-gastos.git
cd control-gastos
npm install
npm run dev
```

```bash
npm test        # pruebas de las funciones de cálculo
npm run build   # build de producción en dist/
```

## Cómo está organizado

```
src/
  App.jsx                  estado principal y armado de la pantalla
  useLocalStorage.js       hook: como useState, pero guarda el valor en el navegador
  utils/finance.js         cálculos: totales, agrupar por categoría, CSV y validación
  components/
    Summary.jsx            tarjetas de ingresos, gastos y balance
    TransactionForm.jsx    formulario
    TransactionList.jsx    lista de movimientos
    CategoryChart.jsx      gráfico por categoría
tests/finance.test.js
```

Los cálculos están en `utils/finance.js` como funciones puras, separadas de los componentes.
Por eso se pueden probar con `node --test` sin montar React ni un navegador.

## Ideas para después

- Presupuesto mensual por categoría con aviso al pasarse
- Gráfico de la evolución mes a mes
- Guardar los datos en una API en lugar del navegador

## Licencia

MIT
