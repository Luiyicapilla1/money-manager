# Bitácora histórica (append-only)

> Cada vez que se cierra una sesión, su resumen se añade aquí.
> No edites entradas anteriores. Solo añades al final.

---

## 2026-06-17 — Feature #1 `initial_mokup` (Mockup inicial) → done

- **Flujo SDD completo:** spec redactado en `specs/initial_mokup/`
  ({requirements,design,tasks}.md) y **aprobado por el humano** antes de
  implementar.
- **Implementación:** tasks T1–T15 ejecutadas. Stack real confirmado =
  Next.js 16 + React 19 + Tailwind 4 + TypeScript (UI web), pese a que la
  descripción de feature_list decía "CLI".
- **Tooling de tests** (autorizado por humano): Vitest + React Testing
  Library + jsdom + @vitejs/plugin-react añadidos como devDependencies.
- **Verificación:** `npm test` → **24/24 tests verdes**. `npm run build` → OK.
- **Trazabilidad:** **14/14 requirements (R1–R14) cubiertos** por al menos un
  test. Detalle en `progress/impl_initial_mokup.md`.
- **Review:** reviewer **APPROVED** (veredicto en
  `progress/review_initial_mokup.md`).
- **Nota de entorno:** en esta máquina `init.sh` / Bash / WSL está roto. Se
  usó `init.ps1` (runner nativo PowerShell, equivalente a `init.sh`) para el
  chequeo de entorno. Tests y build se ejecutaron con `npm test` / `npm run
  build` directamente.