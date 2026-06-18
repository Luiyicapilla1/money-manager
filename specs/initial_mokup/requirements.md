# Requirements — initial_mokup (Mockup inicial)

> Feature #1. Mockup visual estático de money-manager. Sin backend, sin
> persistencia, sin formularios funcionales. Solo maquetación + datos de
> ejemplo (mock) que muestren la propuesta de valor: ver ingresos, gastos y
> ahorro del mes.
>
> Stack objetivo: aplicación web Next.js (App Router) + React + Tailwind CSS.
> Ver `design.md` para la justificación del stack (la `description` original
> mencionaba "CLI"; se descarta).

Notación: EARS estricto. Cada `R<n>` es verificable mediante un test de
componente (React Testing Library, render + asserts sobre el resultado
visible), según `docs/verification.md` (Nivel 2).

---

## R1
El sistema DEBE renderizar una página de dashboard en la ruta raíz `/` que
muestre el título de la aplicación "Money Manager".

## R2
El sistema DEBE mostrar el periodo (mes y año) al que corresponde el resumen
visible, derivado de los datos mock.

## R3
El sistema DEBE mostrar una tarjeta de resumen "Ingresos" con el total de
ingresos del mes calculado como la suma de los importes de los movimientos
mock de tipo ingreso.

## R4
El sistema DEBE mostrar una tarjeta de resumen "Gastos" con el total de
gastos del mes calculado como la suma de los importes (en valor absoluto) de
los movimientos mock de tipo gasto.

## R5
El sistema DEBE mostrar una tarjeta de resumen "Ahorro" con el valor
resultante de restar el total de gastos al total de ingresos
(`ahorro = ingresos - gastos`).

## R6
MIENTRAS el ahorro del mes sea negativo, el sistema DEBE mostrar la tarjeta
de "Ahorro" con un indicador visual de signo negativo (clase de estilo de
alerta y prefijo de signo `-`).

## R7
MIENTRAS el ahorro del mes sea mayor o igual a cero, el sistema DEBE mostrar
la tarjeta de "Ahorro" con un indicador visual de signo positivo (clase de
estilo positivo).

## R8
El sistema DEBE mostrar una tabla de movimientos del mes con una fila por
cada movimiento mock.

## R9
El sistema DEBE mostrar, para cada movimiento de la tabla, su concepto, su
categoría, su fecha y su importe.

## R10
El sistema DEBE formatear todos los importes monetarios en euros con dos
decimales (formato `es-ES`, p. ej. `1.234,56 €`).

## R11
El sistema DEBE renderizar cada importe de gasto con un estilo visual
distinto del de cada importe de ingreso en la tabla de movimientos.

## R12
SI la lista de movimientos mock está vacía ENTONCES el sistema DEBE mostrar
un mensaje de estado vacío "No hay movimientos este mes" en lugar de las
filas de la tabla.

## R13
El sistema DEBE exponer los datos mock (periodo y lista de movimientos) desde
un único módulo de datos en `src/lib/`, de forma que las funciones de cálculo
de totales operen sobre esa fuente y no sobre valores incrustados en la UI.

## R14
El sistema DEBE definir los importes de los movimientos mock con signo: los
gastos como valores negativos y los ingresos como valores positivos, de modo
que los cálculos de R3, R4 y R5 puedan derivarse del signo del importe.
