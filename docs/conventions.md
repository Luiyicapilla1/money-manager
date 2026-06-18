# Convenciones de código

> Homogeneidad extrema. La IA predice mejor cuando el repositorio se parece
> a sí mismo en todas partes.

## Estilo TypeScript / React

- **Versión:** Node 18.18+, TypeScript con `strict: true`.
- **Formato:** Prettier + ESLint según configuración del proyecto. Líneas
  máximo 100 caracteres.
- **Imports:** stdlib/externos primero, luego internos (`@/...`), luego
  relativos. Una agrupación por bloque.
- **Strings:** comillas dobles `"..."` por defecto. Comillas simples solo
  para escapar comillas dobles dentro.
- **Template literals** para interpolación. Nada de concatenación con `+`.
- **`const` por defecto**, luego `let`. `var` nunca.
- **`async/await`** para asincronía. No mezclar con `.then()` sin motivo.

## Nombres

| Tipo                       | Convención        | Ejemplo                 |
|----------------------------|-------------------|-------------------------|
| Módulos / utilidades       | `camelCase`       | `storage.ts`            |
| Componentes React          | `PascalCase`      | `NoteList.tsx`          |
| Tipos / interfaces         | `PascalCase`      | `Note`                  |
| Funciones / variables      | `camelCase`       | `loadNotes`             |
| Constantes                 | `UPPER_SNAKE`     | `DEFAULT_NOTES_PATH`    |
| Hooks                      | prefijo `use`     | `useNotes`              |

## Estructura de archivo

Cada módulo de dominio/datos en `src/lib/` empieza con un comentario de una
línea y los imports agrupados:

```ts
// Una línea describiendo el propósito del módulo.
import { promises as fs } from "node:fs";

import { Note } from "@/lib/notes";
```

Los Client Components arrancan con la directiva en la primera línea:

```tsx
"use client";

import { useState } from "react";
```

## Tests

- Un archivo de test por módulo: `tests/<módulo>.test.ts`.
- Un bloque `describe("<Cosa>", ...)` por unidad lógica, con `it(...)` por caso.
- Los tests que tocan disco usan un directorio temporal real
  (`fs.mkdtemp(path.join(os.tmpdir(), ...))`) y limpian tras de sí.
- Nombres de test descriptivos:
  `it("returns empty when file is missing")`.

## Manejo de errores

Excepciones del dominio en `src/lib/notes.ts`:

```ts
export class NoteError extends Error {} // Base para errores del dominio.

export class NoteNotFound extends NoteError {} // Nota inexistente.
```

Los route handlers y server actions capturan excepciones del dominio y las
traducen a una respuesta adecuada (código HTTP + mensaje). Nunca propagan
stack traces al cliente.

## Comentarios

Por defecto **no** se escriben. Solo se permiten cuando explican un *por qué*
no obvio (p. ej. workaround documentado, invariante sutil). Los nombres deben
hacer el resto.
