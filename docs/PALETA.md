# Paleta de colores — Mis Tareas

Paleta de la aplicación: morado como color principal y fondo celeste, con colores de estado para las prioridades. Todos los colores están definidos como variables CSS en [`src/index.css`](../src/index.css), así que cambiar un color ahí lo cambia en toda la app.

![Paleta de colores](PaletaDeColores.png)

## Colores principales

| Muestra | Nombre | Hex | Variable CSS | Dónde se usa |
|---|---|---|---|---|
| 🟪 | Morado principal | `#7C3AED` | `--color-primario` | Banner superior, botones principales, filtro activo, enlaces |
| 🟪 | Morado oscuro | `#5B21B6` | `--color-primario-hover` | Botones al pasar el mouse |
| ⬜ | Lila claro | `#EDE9FE` | `--color-primario-suave` | Resplandor de los campos al escribir |
| 🟦 | Celeste | `#BCEEFF` | `--color-fondo` | Fondo general de la página |
| ⬜ | Blanco | `#FFFFFF` | `--color-superficie` | Tarjetas, formulario y tareas |

## Texto y bordes

| Muestra | Nombre | Hex | Variable CSS | Dónde se usa |
|---|---|---|---|---|
| ⬛ | Gris carbón | `#1F2937` | `--color-texto` | Texto principal y títulos |
| ⬛ | Gris medio | `#4B5563` | `--color-texto-suave` | Descripciones, textos secundarios, pie de página |
| ⬜ | Gris claro | `#D1D5DB` | `--color-borde` | Bordes de campos y botones secundarios |

## Estados y prioridades

| Muestra | Nombre | Hex | Fondo de etiqueta | Variables CSS | Dónde se usa |
|---|---|---|---|---|---|
| 🟥 | Rojo | `#B91C1C` | `#FEE2E2` | `--color-alta`, `--color-peligro` | Prioridad alta, botón eliminar, errores |
| 🟨 | Ámbar | `#A16207` | `#FEF9C3` | `--color-media` | Prioridad media, estado "Pendiente" |
| 🟩 | Verde | `#15803D` | `#DCFCE7` | `--color-baja`, `--color-exito` | Prioridad baja, tareas completadas, "Cambios guardados" |
| 🟧 | Naranja | `#C2410C` | — | `--color-foco` | Contorno de foco al navegar con teclado (blanco dentro del banner) |

## Contraste y accesibilidad

Medido con la fórmula de contraste de WCAG 2.2. El mínimo para texto normal es **4.5:1** y para contornos de foco **3:1**.

| Combinación | Contraste | Resultado |
|---|---|---|
| Texto blanco sobre morado principal (banner, botones) | 5.70:1 | ✅ AA |
| Texto blanco sobre morado oscuro (hover) | 8.98:1 | ✅ AA y AAA |
| Contador del banner (blanco sobre morado oscurecido) | 7.28:1 | ✅ AA y AAA |
| Enlaces morados sobre fondo celeste | 4.56:1 | ✅ AA |
| Morado principal sobre blanco | 5.70:1 | ✅ AA |
| Texto principal sobre celeste | 11.75:1 | ✅ AA y AAA |
| Texto principal sobre blanco | 14.68:1 | ✅ AA y AAA |
| Texto secundario sobre celeste | 6.05:1 | ✅ AA |
| Texto secundario sobre blanco | 7.56:1 | ✅ AA y AAA |
| Etiqueta "Alta" (rojo sobre rosa) | 5.30:1 | ✅ AA |
| Etiqueta "Media" (ámbar sobre amarillo) | 4.58:1 | ✅ AA |
| Etiqueta "Baja" (verde sobre verde claro) | 4.57:1 | ✅ AA |
| Contorno de foco naranja sobre blanco / celeste | 5.18:1 / 4.15:1 | ✅ (mín. 3:1) |
| Contorno de foco blanco dentro del banner | 5.70:1 | ✅ (mín. 3:1) |

Además, la prioridad nunca se comunica solo con color: cada etiqueta dice "Alta", "Media" o "Baja".

## Decisiones

- **Morado principal:** el primer tono elegido fue `#A875FF`, pero con texto blanco encima solo daba 3.16:1 y no pasaba el mínimo de accesibilidad. Se cambió a `#7C3AED`, del mismo tono pero más intenso, que da 5.70:1.
- **Fondo celeste:** tono suave y luminoso que contrasta con las tarjetas blancas sin cansar la vista.
- **Colores de prioridad:** rojo, ámbar y verde siguen la convención de semáforo, así se entienden de un vistazo.
