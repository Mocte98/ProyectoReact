# Documento de diseño — Mis Tareas

## 1. Objetivo

Una app sencilla y sin distracciones para organizar tareas del día a día. El diseño busca que sea fácil enfocarse: pocas opciones a la vista, colores tranquilos, y la acción principal (agregar una tarea) siempre arriba.

## 2. Pantallas

![Bocetos de las pantallas](Bocetos.png)

### Página no encontrada (`*`)

Mensaje corto y enlace para volver a la lista.

## 3. Paleta de colores

El detalle completo (muestras, variables CSS y tabla de contrastes) está en [PALETA.md](PALETA.md).

| Uso | Color | Notas |
|---|---|---|
| Primario (banner, botones, enlaces) | `#7C3AED` (morado) | Texto blanco encima: contraste 5.7:1 |
| Primario hover | `#5B21B6` | |
| Fondo | `#BCEEFF` (celeste) | Tono suave que contrasta con las tarjetas blancas |
| Superficie (tarjetas) | `#FFFFFF` | |
| Texto | `#1F2937` | Contraste 11.8:1 sobre el fondo y 14.7:1 sobre blanco |
| Texto suave | `#4B5563` | Contraste 6.1:1 sobre el fondo y 7.6:1 sobre blanco |
| Prioridad alta / peligro | `#B91C1C` | |
| Prioridad media | `#A16207` | |
| Prioridad baja / éxito | `#15803D` | |
| Foco del teclado | `#C2410C` (naranja) | Contorno de 3 px; blanco dentro del banner |

Todos los colores de texto cumplen WCAG AA (contraste ≥ 4.5:1). La prioridad nunca se comunica solo con color: la etiqueta siempre dice "Alta", "Media" o "Baja".

## 4. Estructura de componentes

```
main.jsx
└── BrowserRouter
    └── TareasProvider            (estado global: tareas, filtro, acciones)
        └── App                   (rutas)
            └── Layout            (encabezado con contador, <Outlet/>, pie)
                ├── PaginaTareas          "/"
                │   ├── FormularioTarea   (crear)
                │   ├── FiltroTareas
                │   └── ListaTareas
                │       └── ElementoTarea ×N
                │           └── EtiquetaPrioridad
                ├── PaginaDetalle         "/tarea/:id"
                │   ├── EtiquetaPrioridad
                │   └── FormularioTarea   (editar, se reutiliza)
                └── PaginaNoEncontrada    "*"
```

## 5. Estado y datos

Cada tarea tiene esta forma:

```js
{
  id: 'uuid',
  titulo: 'Estudiar React',
  descripcion: 'Repasar Context y pruebas',
  prioridad: 'alta' | 'media' | 'baja',
  completada: false,
  creadaEn: '2026-12-19T18:00:00.000Z'
}
```

- **Context API + `useReducer`**: el `TareasProvider` guarda la lista de tareas con un reducer. Las acciones (`AGREGAR`, `EDITAR`, `ALTERNAR`, `ELIMINAR`, `LIMPIAR_COMPLETADAS`) están separadas en `tareasReducer.js`, que es una función pura y fácil de probar.
- Los componentes no usan `dispatch` directamente: el Provider expone funciones con nombre claro (`agregarTarea`, `editarTarea`, etc.).
- **`localStorage`**: las tareas se cargan una vez al iniciar (inicialización perezosa de `useReducer`) y se guardan con un `useEffect` cada vez que cambian. El filtro elegido también se recuerda, con el hook `useLocalStorage`.
- **Hooks personalizados**:
  - `useTareas()`: da acceso al contexto, calcula la lista filtrada y los contadores con `useMemo`, y avisa con un error claro si se usa fuera del Provider.
  - `useLocalStorage(clave, valorInicial)`: igual que `useState`, pero persistente.

## 6. Decisiones de diseño

- **Un solo formulario para crear y editar** (`FormularioTarea`), configurable por props. Menos código repetido.
- **CSS Modules**: cada componente tiene su `.module.css`, así las clases no chocan entre componentes. Solo las variables de color y el reset viven en `index.css`.
- **Animación**: cada tarea nueva aparece con un desvanecido y deslizamiento corto (300 ms). Botones y casillas tienen transiciones suaves de color. Si la persona activó "reducir movimiento" en su sistema, las animaciones se desactivan.
- **Rendimiento**: `ListaTareas` y `ElementoTarea` usan `React.memo`, las acciones usan `useCallback` y el valor del contexto usa `useMemo`, para evitar renders innecesarios.
- **Responsive**: contenido centrado con ancho máximo de 720 px; en pantallas pequeñas el formulario se acomoda en una columna.

## 7. Accesibilidad

- Todos los campos tienen `<label>` asociado (con `useId`).
- Errores del formulario con `role="alert"`, `aria-invalid` y `aria-describedby`.
- Las casillas y botones de eliminar tienen nombres accesibles ("Marcar «Comprar pan» como completada", "Eliminar «Comprar pan»").
- Los filtros usan `aria-pressed` para indicar cuál está activo.
- Enlace "Saltar al contenido" para quien navega con teclado.
- Contador de pendientes y mensaje de "Cambios guardados" con `aria-live` / `role="status"` para lectores de pantalla.
- Todo se puede usar solo con teclado (Tab, Espacio, Enter), con un contorno de foco naranja muy visible.
- `lang="es"` en el HTML.

## 8. Pruebas

Vitest + React Testing Library (`npm test`):

1. **Reducer**: agregar, alternar, editar, eliminar y limpiar completadas sin mutar el estado.
2. **`useLocalStorage`**: guarda y recupera valores.
3. **App completa**: crear una tarea (y que se guarde en `localStorage`), validación de título vacío, completar + filtrar + eliminar, editar desde la página de detalle y página 404.
