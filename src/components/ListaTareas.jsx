import { memo } from 'react'
import ElementoTarea from './ElementoTarea.jsx'
import estilos from './ListaTareas.module.css'

const MENSAJES_VACIO = {
  todas: 'Aún no tienes tareas. ¡Agrega la primera arriba!',
  pendientes: 'No tienes tareas pendientes. 🎉',
  completadas: 'Todavía no completas ninguna tarea.',
}

// React.memo: la lista solo se vuelve a dibujar si cambian sus props.
function ListaTareas({ tareas, filtro, onAlternar, onEliminar }) {
  if (tareas.length === 0) {
    return <p className={estilos.vacio}>{MENSAJES_VACIO[filtro]}</p>
  }

  return (
    <ul className={estilos.lista} aria-label="Lista de tareas">
      {tareas.map((tarea) => (
        <ElementoTarea key={tarea.id} tarea={tarea} onAlternar={onAlternar} onEliminar={onEliminar} />
      ))}
    </ul>
  )
}

export default memo(ListaTareas)
