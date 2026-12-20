import { FILTROS } from '../hooks/useTareas'
import estilos from './FiltroTareas.module.css'

// Botones para elegir qué tareas mostrar. aria-pressed indica cuál está activo.
export default function FiltroTareas({ filtro, onCambiar, contadores }) {
  const cantidades = {
    todas: contadores.total,
    pendientes: contadores.pendientes,
    completadas: contadores.completadas,
  }

  return (
    <div className={estilos.filtros} role="group" aria-label="Filtrar tareas">
      {Object.entries(FILTROS).map(([clave, etiqueta]) => (
        <button
          key={clave}
          type="button"
          className={estilos.boton}
          aria-pressed={filtro === clave}
          onClick={() => onCambiar(clave)}
        >
          {etiqueta} <span className={estilos.cantidad}>{cantidades[clave]}</span>
        </button>
      ))}
    </div>
  )
}
