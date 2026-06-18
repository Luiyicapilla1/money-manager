# Arquitectura — Qué significa "hacer un buen trabajo"

> Este documento define el estándar de calidad. Los agentes revisores
> evalúan código contra este archivo. Si no está aquí, no es un requisito.

## Estructura de directorios

El proyecto usa el directorio `src/` de Next.js como raíz del código. Tanto
`app/` como el resto de carpetas viven dentro de `src/`:

```
src/
├── app/          # App Router: rutas, layouts, route handlers
├── components/   # Componentes React reutilizables
└── lib/          # Dominio y capa de datos (lógica, modelos, persistencia)
```

No crear código de aplicación fuera de `src/`.

## Principios

1. **Capas claras.** El proyecto separa responsabilidades en tres capas y
   solo tres:
   - **Presentación** (`src/app/`, `src/components/`) — componentes React y
     rutas de Next.js (App Router). Renderizan e interactúan con el usuario.
   - **Dominio** (`src/lib/`) — modelos y lógica de negocio en funciones
     puras, independientes de React y del framework.
   - **Datos** (`src/lib/`, p. ej. `src/lib/storage.ts`) — persistencia
     (JSON en disco). Es la única capa que toca el sistema de archivos.
   No introducir capas adicionales (servicios, repositorios, ORMs) hasta que
   haya una razón concreta documentada en `feature_list.json`.

2. **Server por defecto.** Los componentes son Server Components salvo que
   necesiten estado o eventos del navegador. Marca `"use client"` solo en el
   componente más cercano a la interacción, no en la raíz del árbol.

3. **Sin dependencias externas innecesarias.** Solo `next`, `react`,
   `react-dom` y el tooling declarado (TypeScript, linter, runner de tests).
   Si una feature requiere otra dependencia, primero se discute
   (estado `blocked`).

4. **Errores explícitos.** Las funciones que pueden fallar (id no existe,
   archivo corrupto) lanzan excepciones nombradas, no devuelven `null` ni
   `undefined` de forma silenciosa. En rutas, traducir el error a un código
   de estado HTTP adecuado.

5. **Inmutabilidad por defecto.** Los modelos del dominio son objetos de
   solo lectura (`readonly` / `Readonly<T>`). Modificar = crear una nueva
   instancia; nunca mutar props ni estado directamente.

6. **Atomicidad en disco.** Toda escritura al archivo JSON se hace primero
   en un archivo temporal y luego `fs.rename()`. Nunca dejar el archivo a
   medio escribir.

7. **TypeScript estricto.** `strict: true`. Evitar `any` salvo razón
   documentada. Los tipos del dominio viven con su modelo, no duplicados.

## Flujo de datos

```
usuario  ─→  src/app/ (Server/Client Components, route handlers)
              │
              ├─ usa el modelo del dominio (src/lib/notes.ts u otro)
              │
              └─→  capa de datos (src/lib/storage.ts: load() / save())
                       │
                       └─→  archivo .json (en disco)
```

## Qué NO hacer

- No usar `console.log()` para errores. Lanza excepciones nombradas o usa
  `console.error` y propaga el fallo a quien deba manejarlo.
- No mezclar acceso a disco con lógica de dominio: la capa de datos es la
  única que usa `fs`.
- No acceder al sistema de archivos desde un Client Component: la lectura y
  escritura ocurren en el servidor (Server Components, route handlers o
  server actions).
- No leer/escribir el archivo en cada operación dentro de un bucle. Carga al
  inicio, modifica en memoria, guarda al final.
- No añadir un sistema de configuración. La ruta del archivo se pasa
  explícitamente o usa la constante por defecto.
