import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useLocalStorage } from './useLocalStorage'

describe('useLocalStorage', () => {
  it('usa el valor inicial y guarda los cambios en localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('prueba', 'hola'))
    expect(result.current[0]).toBe('hola')

    act(() => result.current[1]('adiós'))

    expect(result.current[0]).toBe('adiós')
    expect(JSON.parse(localStorage.getItem('prueba'))).toBe('adiós')
  })

  it('recupera el valor guardado previamente', () => {
    localStorage.setItem('prueba', JSON.stringify(42))
    const { result } = renderHook(() => useLocalStorage('prueba', 0))
    expect(result.current[0]).toBe(42)
  })
})
