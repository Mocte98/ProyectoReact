import { useContext, useMemo } from 'react'
import { TareasContext } from '../context/tareasContext'

export const FILTROS = {
  todas: 'Todas',
  pendientes: 'Pendientes',
  completadas: 'Completadas',
}

// Hook personalizado principal: da acceso al estado global de tareas
// y calcula la lista filtrada y los contadores.
export function useTareas() {
  const contexto = useContext(TareasContext)
  if (!contexto) {
    throw new Error('useTareas debe usarse dentro de <TareasProvider>')
  }

  const { tareas, filtro } = contexto

  const tareasFiltradas = useMemo(() => {
    if (filtro === 'pendientes') return tareas.filter((t) => !t.completada)
    if (filtro === 'completadas') return tareas.filter((t) => t.completada)
    return tareas
  }, [tareas, filtro])

  const contadores = useMemo(() => {
    const completadas = tareas.filter((t) => t.completada).length
    return { total: tareas.length, completadas, pendientes: tareas.length - completadas }
  }, [tareas])

  return { ...contexto, tareasFiltradas, contadores }
}
