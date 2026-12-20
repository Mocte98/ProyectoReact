import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import PaginaTareas from './pages/PaginaTareas.jsx'
import PaginaDetalle from './pages/PaginaDetalle.jsx'
import PaginaNoEncontrada from './pages/PaginaNoEncontrada.jsx'

// Rutas de la aplicación:
//   /           -> lista de tareas (crear, filtrar, completar, eliminar)
//   /tarea/:id  -> detalle y edición de una tarea
//   *           -> página 404
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<PaginaTareas />} />
        <Route path="tarea/:id" element={<PaginaDetalle />} />
        <Route path="*" element={<PaginaNoEncontrada />} />
      </Route>
    </Routes>
  )
}
