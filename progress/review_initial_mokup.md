# Review — feature 1 (initial_mokup)

**Veredicto:** APPROVED

## Trazabilidad requirements ↔ tests (verificada contra los archivos de test, no solo el informe)
- R1: [x] `tests/page.test.tsx` > "shows the application title" (heading "Money Manager")
- R2: [x] `tests/page.test.tsx` > "shows the period derived from the mock data" (/junio 2026/) + `tests/movements.test.ts` > "exposes a period..."
- R3: [x] `tests/movements.test.ts` > "totalIncome sums only positive amounts" + `tests/page.test.tsx` tarjeta Ingresos
- R4: [x] `tests/movements.test.ts` > "totalExpenses sums the absolute value of negative amounts" + dashboard tarjeta Gastos
- R5: [x] `tests/movements.test.ts` > "summarize ... positive savings" y "... negative savings" + dashboard tarjeta Ahorro
- R6: [x] `tests/SummaryCard.test.tsx` > "applies the negative tone and sign for negative savings" (data-tone=negative, "-", clase red)
- R7: [x] `tests/SummaryCard.test.tsx` > "applies the positive tone for savings >= 0" (data-tone=positive, clase emerald)
- R8: [x] `tests/MovementsTable.test.tsx` > "renders one row per movement" (rows == movements+1)
- R9: [x] `tests/MovementsTable.test.tsx` > "shows concept, category, date and amount..." + "renders column headers"
- R10: [x] `tests/format.test.ts` (1.234,56 / 2.100,00 / €) + comprobaciones en SummaryCard/MovementsTable/page
- R11: [x] `tests/MovementsTable.test.tsx` > "styles expense and income amounts differently" (emerald vs red) + tonos SummaryCard
- R12: [x] `tests/MovementsTable.test.tsx` > "shows an empty state when there are no movements" ("No hay movimientos este mes", sin tabla)
- R13: [x] `tests/movements.test.ts` > "MOCK data exposes a period and at least six movements" (datos importados de @/src/lib/movements; cálculos operan sobre la fuente)
- R14: [x] `tests/movements.test.ts` > "encodes expenses as negative and incomes as positive amounts"

Cada test del directorio `tests/` mapea a algún R (sin tests huérfanos).

## Tasks completas
- T1: [x]  T2: [x]  T3: [x]  T4: [x]  T5: [x]  T6: [x]  T7: [x]  T8: [x]
- T9: [x] (Vitest+RTL+jsdom+plugin-react, autorización humana documentada)
- T10: [x]  T11: [x]  T12: [x]  T13: [x]  T14: [x]  T15: [x]
Todas en [x]. Sin tasks pendientes.

## Checkpoints
- C1: [x] Archivos base presentes. init.sh no ejecutable directamente (Bash roto en esta máquina Windows); existe `init.ps1` con comprobaciones idénticas y el leader confirmó suite verde. Los chequeos que realiza init.sh (archivos, feature_list válido, tests verdes) se cumplen.
- C2: [x] Una sola feature in_progress; tests pasan (24/24 confirmado por leader); current.md describe la sesión activa.
- C3: [x] src/ solo contiene app/components/lib previstos; deps de runtime solo next/react/react-dom; devDeps de tooling autorizadas; sin console.log ni TODOs (grep limpio).
- C4: [x] Tests por cada módulo de src/ (movements, format, SummaryCard, MovementsTable, page); npm test verde. El mockup es en memoria, sin fs (la cláusula fs.mkdtemp de C4 no aplica a esta feature por diseño documentado).
- C5: [~] progress/history.md y limpieza de current.md = tarea de CIERRE del leader, no del implementer; no bloquea la aprobación del código.
- C6: [x] specs/initial_mokup/ con los 3 archivos; requirements.md en EARS estricto; todas las tasks [x]; cada R1–R14 con test concreto.

## Observaciones (no bloqueantes)
1. init.sh no se ejecuta en este Windows (Bash/WSL roto, documentado). Mitigado por init.ps1 equivalente + verificación verde del leader.
2. Cierre de sesión: crear progress/history.md y limpiar progress/current.md antes/al marcar la feature done.

## Cambios requeridos
Ninguno sobre el código del implementer. Trazabilidad completa, tasks completas, sin código muerto/debug, alcance del mockup respetado.
