// Reducer de tareas: funciones puras que reciben el estado actual y una acción,
// y regresan el estado nuevo. No modifican el arreglo original (inmutabilidad).

export const ACCIONES = {
  AGREGAR: 'AGREGAR',
  EDITAR: 'EDITAR',
  ALTERNAR: 'ALTERNAR',
  ELIMINAR: 'ELIMINAR',
  LIMPIAR_COMPLETADAS: 'LIMPIAR_COMPLETADAS',
}

export function tareasReducer(tareas, accion) {
  switch (accion.type) {
    case ACCIONES.AGREGAR:
      return [accion.payload, ...tareas]

    case ACCIONES.EDITAR:
      return tareas.map((tarea) =>
        tarea.id === accion.payload.id ? { ...tarea, ...accion.payload } : tarea,
      )

    case ACCIONES.ALTERNAR:
      return tareas.map((tarea) =>
        tarea.id === accion.payload ? { ...tarea, completada: !tarea.completada } : tarea,
      )

    case ACCIONES.ELIMINAR:
      return tareas.filter((tarea) => tarea.id !== accion.payload)

    case ACCIONES.LIMPIAR_COMPLETADAS:
      return tareas.filter((tarea) => !tarea.completada)

    default:
      throw new Error(`Acción desconocida: ${accion.type}`)
  }
}

// Crea una tarea nueva con valores por defecto.
export function crearTarea({ titulo, descripcion = '', prioridad = 'media' }) {
  return {
    id: crypto.randomUUID(),
    titulo: titulo.trim(),
    descripcion: descripcion.trim(),
    prioridad,
    completada: false,
    creadaEn: new Date().toISOString(),
  }
}
