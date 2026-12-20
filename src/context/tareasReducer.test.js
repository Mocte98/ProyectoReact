import { describe, expect, it } from 'vitest'
import { ACCIONES, crearTarea, tareasReducer } from './tareasReducer'

describe('tareasReducer', () => {
  const base = [
    { id: '1', titulo: 'Leer', descripcion: '', prioridad: 'media', completada: false },
    { id: '2', titulo: 'Correr', descripcion: '', prioridad: 'baja', completada: true },
  ]

  it('agrega una tarea al inicio', () => {
    const nueva = crearTarea({ titulo: '  Estudiar  ' })
    const estado = tareasReducer(base, { type: ACCIONES.AGREGAR, payload: nueva })
    expect(estado).toHaveLength(3)
    expect(estado[0].titulo).toBe('Estudiar')
    expect(estado[0].completada).toBe(false)
  })

  it('alterna, edita y elimina sin modificar el estado original', () => {
    let estado = tareasReducer(base, { type: ACCIONES.ALTERNAR, payload: '1' })
    expect(estado[0].completada).toBe(true)
    expect(base[0].completada).toBe(false) // inmutabilidad

    estado = tareasReducer(estado, { type: ACCIONES.EDITAR, payload: { id: '1', titulo: 'Leer 20 min' } })
    expect(estado[0].titulo).toBe('Leer 20 min')

    estado = tareasReducer(estado, { type: ACCIONES.ELIMINAR, payload: '2' })
    expect(estado.map((t) => t.id)).toEqual(['1'])
  })

  it('limpia solo las completadas', () => {
    const estado = tareasReducer(base, { type: ACCIONES.LIMPIAR_COMPLETADAS })
    expect(estado.map((t) => t.id)).toEqual(['1'])
  })
})
