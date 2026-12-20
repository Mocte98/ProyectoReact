import { memo } from 'react'
import { Link } from 'react-router'
import EtiquetaPrioridad from './EtiquetaPrioridad.jsx'
import estilos from './ElementoTarea.module.css'

// Una tarea dentro de la lista: casilla para completar, enlace al detalle y botón para eliminar.
function ElementoTarea({ tarea, onAlternar, onEliminar }) {
  const idCasilla = `tarea-${tarea.id}`

  return (
    <li className={`${estilos.tarea} ${tarea.completada ? estilos.completada : ''}`}>
      <input
        id={idCasilla}
        type="checkbox"
        className={estilos.casilla}
        checked={tarea.completada}
        onChange={() => onAlternar(tarea.id)}
      />
      <label htmlFor={idCasilla} className={estilos.oculto}>
        Marcar «{tarea.titulo}» como {tarea.completada ? 'pendiente' : 'completada'}
      </label>

      <div className={estilos.contenido}>
        <Link to={`/tarea/${tarea.id}`} className={estilos.titulo}>
          {tarea.titulo}
        </Link>
        {tarea.descripcion && <p className={estilos.descripcion}>{tarea.descripcion}</p>}
      </div>

      <EtiquetaPrioridad prioridad={tarea.prioridad} />

      <button
        type="button"
        className={estilos.eliminar}
        onClick={() => onEliminar(tarea.id)}
        aria-label={`Eliminar «${tarea.titulo}»`}
      >
        <span aria-hidden="true">✕</span>
      </button>
    </li>
  )
}

export default memo(ElementoTarea)
