import estilos from './EtiquetaPrioridad.module.css'

const TEXTOS = { alta: 'Alta', media: 'Media', baja: 'Baja' }

// Etiqueta de color para la prioridad. Incluye texto (no solo color) por accesibilidad.
export default function EtiquetaPrioridad({ prioridad }) {
  return (
    <span className={`${estilos.etiqueta} ${estilos[prioridad] ?? ''}`}>
      <span className={estilos.oculto}>Prioridad </span>
      {TEXTOS[prioridad] ?? prioridad}
    </span>
  )
}
