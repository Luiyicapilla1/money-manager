# Verificación — Cómo demostrar que el trabajo funciona

> Regla de oro: **el agente no dice "funciona", lo demuestra**.
> Toda feature termina con evidencia ejecutable, no con afirmaciones.

## Niveles de verificación

### Nivel 1 — Tests unitarios (obligatorio)

Toda función pública en `src/` tiene al menos un test en `tests/` que:

1. Cubre el camino feliz.
2. Cubre al menos un camino de error si la función puede fallar.

Comando:
```bash
npm test
```

### Nivel 2 — Test de integración (obligatorio para features de UI/API)

Las features que añaden route handlers, server actions o componentes se
verifican ejecutando el código real contra un archivo temporal:

```ts
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";

import { GET } from "@/app/api/notes/recent/route";

const dir = await fs.mkdtemp(path.join(os.tmpdir(), "notes-"));
process.env.NOTES_FILE = path.join(dir, "notes.json");

const res = await GET(new Request("http://localhost/api/notes/recent"));
expect(res.status).toBe(200);
```

Para componentes React, usar React Testing Library: renderizar, interactuar y
comprobar el resultado visible, no el detalle de implementación.

### Nivel 3 — Smoke test manual (opcional pero recomendado)

Antes de cerrar la sesión, ejecuta un flujo end-to-end contra el servidor de
desarrollo con un archivo temporal:

```bash
NOTES_FILE=/tmp/notes_demo.json npm run dev &
curl -s -X POST localhost:3000/api/notes -d '{"title":"test","body":"x"}'
curl -s localhost:3000/api/notes
kill %1 && rm /tmp/notes_demo.json
```

### Nivel 4 — Trazabilidad de requirements (obligatorio para features con `"sdd": true`)

Cada `R<n>` de `specs/<name>/requirements.md` debe poder mapearse a al
menos un test concreto en `tests/`. El reviewer rechaza si falta cobertura.

El implementer documenta el mapa en `progress/impl_<name>.md`:

```markdown
## Trazabilidad
- R1 → `recent returns default limit`
- R2 → `recent rejects invalid limit`
- R3 → `recent honors custom limit`
```

## Anti-patrones (no hacer)

- ❌ "He añadido el endpoint, debería funcionar." → falta test ejecutable.
- ❌ Test que solo verifica que la función no lanza excepción. → tiene que
  comprobar el resultado concreto.
- ❌ `mock` del filesystem. → usa un directorio temporal real con
  `fs.mkdtemp()`.
- ❌ Marcar la feature como `done` sin pasar `./init.sh`.

## Verificación final antes de cerrar

```bash
./init.sh           # debe terminar con [OK] Entorno listo
```

Si `./init.sh` está rojo, **no** marques nada como `done`. Anota el bloqueo
en `progress/current.md` con estado `blocked` en `feature_list.json`.
