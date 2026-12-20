import { NavLink, Outlet } from 'react-router'
import { useTareas } from '../hooks/useTareas'
import estilos from './Layout.module.css'

// Estructura común a todas las páginas: encabezado, contenido y pie.
export default function Layout() {
  const { contadores } = useTareas()

  return (
    <div className={estilos.app}>
      <a href="#contenido" className={estilos.saltar}>
        Saltar al contenido
      </a>

      <header className={estilos.encabezado}>
        <div className={estilos.contenedor}>
          <NavLink to="/" className={estilos.marca}>
            <span aria-hidden="true">✓</span> Mis Tareas
          </NavLink>
          <p className={estilos.resumen} aria-live="polite">
            {contadores.pendientes} pendiente{contadores.pendientes === 1 ? '' : 's'} de{' '}
            {contadores.total}
          </p>
        </div>
      </header>

      <main id="contenido" className={estilos.contenedor} tabIndex={-1}>
        <Outlet />
      </main>

      <footer className={estilos.pie}>
        <p>Reto Final · React Bootcamp</p>
      </footer>
    </div>
  )
}
