import { createContext } from 'react'

// El objeto de contexto vive en su propio archivo para que el Provider
// (TareasProvider.jsx) solo exporte componentes.
export const TareasContext = createContext(null)
