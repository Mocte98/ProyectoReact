import { Link } from 'react-router'
import estilos from './Paginas.module.css'

export default function PaginaNoEncontrada() {
  return (
    <div className={estilos.pagina}>
      <h1 className={estilos.titulo}>Página no encontrada</h1>
      <p>La dirección que buscas no existe.</p>
      <Link to="/" className={estilos.enlace}>
        ← Ir a mis tareas
      </Link>
    </div>
  )
}
