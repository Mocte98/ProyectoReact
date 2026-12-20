import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import App from '../App.jsx'
import { TareasProvider } from '../context/TareasProvider.jsx'

// Renderiza la app completa (router + contexto) empezando en la ruta indicada.
export function renderizarApp(ruta = '/') {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <TareasProvider>
        <App />
      </TareasProvider>
    </MemoryRouter>,
  )
}
