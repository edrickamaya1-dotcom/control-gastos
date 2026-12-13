# 💰 Mis Finanzas — Control de gastos

Aplicación web para registrar **ingresos y gastos personales**, ver el balance del mes y saber en qué categorías se va el dinero.
Hecha con **React 19 y Vite**, sin librerías extra: el gráfico, el tema oscuro y el guardado de datos están programados desde cero.

> *Personal expense tracker built with React and Vite: monthly balance, spending by category, CSV export and dark mode.*

🔗 **Demo en vivo:** _próximamente (Vercel)_

---

## ✨ Funcionalidades

- ➕ Registrar ingresos y gastos con descripción, monto, fecha y categoría
- ⚖️ Resumen de **ingresos, gastos y balance**
- 📊 **Gráfico de gastos por categoría** con porcentajes, hecho solo con CSS
- 📅 Filtro por mes y por tipo de movimiento
- ⬇️ **Exportar a CSV** para abrirlo en Excel o Power BI
- 💾 Los datos se guardan en el navegador (`localStorage`)
- 🌙 Tema claro y oscuro
- 📱 Diseño adaptable a celulares
- ✅ Validación del formulario con mensajes claros

## 🛠️ Tecnologías

| Área | Herramienta |
|---|---|
| UI | React 19 (componentes funcionales y hooks) |
| Empaquetador | Vite |
| Estilos | CSS con variables (temas) |
| Pruebas | Test runner nativo de Node (`node:test`) |
| Despliegue | Vercel |

## 🧠 Conceptos de React aplicados

- **Componentes reutilizables** con props (`Summary`, `TransactionForm`, `TransactionList`, `CategoryChart`)
- **Hook personalizado** `useLocalStorage`: funciona como `useState`, pero guarda los datos en el navegador
- **`useMemo`** para no repetir cálculos cuando los datos no cambian
- **Formularios controlados** y estado derivado
- **Lógica separada de la interfaz**: los cálculos están en `src/utils/finance.js` como funciones puras, fáciles de probar

## 📁 Estructura

```
src/
├── main.jsx               # Punto de entrada
├── App.jsx                # Estado principal y composición de la app
├── useLocalStorage.js     # Hook para guardar datos en el navegador
├── sampleData.js          # Movimientos de ejemplo
├── styles.css             # Estilos y temas
├── components/
│   ├── Summary.jsx         # Tarjetas de ingresos, gastos y balance
│   ├── TransactionForm.jsx # Formulario para nuevos movimientos
│   ├── TransactionList.jsx # Lista de movimientos
│   └── CategoryChart.jsx   # Gráfico de barras por categoría
└── utils/
    └── finance.js          # Cálculos: totales, agrupación, CSV, validación
tests/
└── finance.test.js         # Pruebas de las funciones de cálculo
```

## 🚀 Cómo ejecutarlo

```bash
git clone https://github.com/edrickamaya1-dotcom/control-gastos.git
cd control-gastos
npm install
npm run dev
```

Abre la dirección que muestra la terminal (normalmente **http://localhost:5173**).

| Script | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Versión optimizada para producción en `dist/` |
| `npm run preview` | Muestra la versión de producción |
| `npm test` | Ejecuta las pruebas |

## 🔮 Próximas mejoras

- Presupuestos mensuales por categoría con alertas
- Gráfico de evolución mes a mes
- Sincronizar los datos con una API y una base de datos

## 📄 Licencia

[MIT](LICENSE)

---

Hecho por **Edrick Amaya** · [GitHub](https://github.com/edrickamaya1-dotcom) · [LinkedIn](https://linkedin.com/in/edrick-xavier-amaya-iraheta-5758aa3a1)
