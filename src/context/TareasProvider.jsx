import { useCallback, useEffect, useMemo, useReducer } from 'react'
import { TareasContext } from './tareasContext'
import { ACCIONES, crearTarea, tareasReducer } from './tareasReducer'
import { useLocalStorage } from '../hooks/useLocalStorage'

export const CLAVE_TAREAS = 'gestor-tareas:tareas'
export const CLAVE_FILTRO = 'gestor-tareas:filtro'

// Lee las tareas guardadas en localStorage al arrancar la app.
function cargarTareas() {
  try {
    const guardadas = localStorage.getItem(CLAVE_TAREAS)
    return guardadas ? JSON.parse(guardadas) : []
  } catch {
    return []
  }
}

export function TareasProvider({ children }) {
  // useReducer con inicialización perezosa: cargarTareas solo corre una vez.
  const [tareas, dispatch] = useReducer(tareasReducer, undefined, cargarTareas)

  // El filtro también se recuerda entre visitas, con nuestro hook personalizado.
  const [filtro, setFiltro] = useLocalStorage(CLAVE_FILTRO, 'todas')

  // Cada vez que cambian las tareas, las guardamos en localStorage.
  useEffect(() => {
    localStorage.setItem(CLAVE_TAREAS, JSON.stringify(tareas))
  }, [tareas])

  // Acciones: funciones con nombre claro para que los componentes no usen dispatch directo.
  const agregarTarea = useCallback((datos) => {
    const tarea = crearTarea(datos)
    dispatch({ type: ACCIONES.AGREGAR, payload: tarea })
    return tarea
  }, [])

  const editarTarea = useCallback((id, cambios) => {
    dispatch({
      type: ACCIONES.EDITAR,
      payload: {
        id,
        ...cambios,
        titulo: cambios.titulo?.trim(),
        descripcion: cambios.descripcion?.trim() ?? '',
      },
    })
  }, [])

  const alternarTarea = useCallback((id) => {
    dispatch({ type: ACCIONES.ALTERNAR, payload: id })
  }, [])

  const eliminarTarea = useCallback((id) => {
    dispatch({ type: ACCIONES.ELIMINAR, payload: id })
  }, [])

  const limpiarCompletadas = useCallback(() => {
    dispatch({ type: ACCIONES.LIMPIAR_COMPLETADAS })
  }, [])

  // useMemo evita crear un objeto nuevo en cada render (y re-renders innecesarios).
  const valor = useMemo(
    () => ({
      tareas,
      filtro,
      setFiltro,
      agregarTarea,
      editarTarea,
      alternarTarea,
      eliminarTarea,
      limpiarCompletadas,
    }),
    [tareas, filtro, setFiltro, agregarTarea, editarTarea, alternarTarea, eliminarTarea, limpiarCompletadas],
  )

  return <TareasContext.Provider value={valor}>{children}</TareasContext.Provider>
}
