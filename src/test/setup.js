import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach } from 'vitest'

// Cada prueba empieza con localStorage vacío y el DOM limpio.
beforeEach(() => localStorage.clear())
afterEach(() => cleanup())
