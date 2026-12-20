# Mis Tareas — Gestor de tareas con React

Proyecto React Bootcamp: una aplicación para crear, completar, editar, eliminar y filtrar tareas. Los datos se guardan en `localStorage`, así que no se pierden al recargar.

## Requisitos

- Node.js 22 o superior
- npm

## Instalación y uso

```bash
npm install      # instala las dependencias
npm run dev      # arranca la app en modo desarrollo (http://localhost:5173)
npm test         # corre las pruebas una vez
npm run build    # genera la versión de producción en dist/
```

Otros scripts: `npm run test:watch` (pruebas en modo observador), `npm run lint` (revisión de código con oxlint), `npm run preview` (sirve la versión de producción).

## Funcionalidades

| Requisito del reto | Dónde está |
|---|---|
| Crear, completar, editar y eliminar tareas | `FormularioTarea`, `ElementoTarea`, `PaginaDetalle` |
| Filtrar (todas / pendientes / completadas) | `FiltroTareas` + `useTareas` |
| Persistencia en `localStorage` | `TareasProvider` y `useLocalStorage` |
| 2+ rutas con React Router | `/`, `/tarea/:id` y una página 404 (`App.jsx`) |
| Estado global con Context API | `context/` (Context + `useReducer` con acciones separadas) |
| CSS Modules, transición y accesibilidad | archivos `*.module.css`, animación al agregar tarea |
| Hooks personalizados | `useTareas` y `useLocalStorage` |
| Pruebas con Vitest + React Testing Library | 10 pruebas en 3 archivos `*.test.*` |
| Extra: `React.memo` / `useMemo` | `ListaTareas`, `ElementoTarea`, `useTareas`, valor del Provider |

## Estructura

```
src/
├── App.jsx                 # definición de rutas
├── main.jsx                # BrowserRouter + TareasProvider
├── index.css               # variables de color y estilos globales mínimos
├── context/
│   ├── tareasContext.js    # createContext
│   ├── TareasProvider.jsx  # estado global + acciones + localStorage
│   └── tareasReducer.js    # reducer puro y crearTarea()
├── hooks/
│   ├── useTareas.js        # acceso al contexto, lista filtrada y contadores
│   └── useLocalStorage.js  # useState que se guarda en localStorage
├── components/             # piezas reutilizables, cada una con su .module.css
│   ├── Layout.jsx
│   ├── FormularioTarea.jsx
│   ├── FiltroTareas.jsx
│   ├── ListaTareas.jsx
│   ├── ElementoTarea.jsx
│   └── EtiquetaPrioridad.jsx
├── pages/                  # una por ruta
│   ├── PaginaTareas.jsx
│   ├── PaginaDetalle.jsx
│   └── PaginaNoEncontrada.jsx
└── test/                   # configuración y utilidades de pruebas
```

El documento de diseño (pantallas, componentes y decisiones) está en [docs/DISENO.md](docs/DISENO.md) y la paleta de colores en [docs/PALETA.md](docs/PALETA.md).
