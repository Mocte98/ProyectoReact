import FormularioTarea from '../components/FormularioTarea.jsx'
import FiltroTareas from '../components/FiltroTareas.jsx'
import ListaTareas from '../components/ListaTareas.jsx'
import { useTareas } from '../hooks/useTareas'
import estilos from './Paginas.module.css'

// Ruta "/": crear tareas, filtrarlas y ver la lista.
export default function PaginaTareas() {
  const {
    tareasFiltradas,
    contadores,
    filtro,
    setFiltro,
    agregarTarea,
    alternarTarea,
    eliminarTarea,
    limpiarCompletadas,
  } = useTareas()

  return (
    <div className={estilos.pagina}>
      <h1 className={estilos.titulo}>Mis tareas</h1>

      <FormularioTarea encabezado="Nueva tarea" onGuardar={agregarTarea} />

      <section className={estilos.seccion} aria-labelledby="titulo-lista">
        <div className={estilos.barra}>
          <h2 id="titulo-lista" className={estilos.subtitulo}>
            Lista
          </h2>
          <FiltroTareas filtro={filtro} onCambiar={setFiltro} contadores={contadores} />
        </div>

        <ListaTareas
          tareas={tareasFiltradas}
          filtro={filtro}
          onAlternar={alternarTarea}
          onEliminar={eliminarTarea}
        />

        {contadores.completadas > 0 && (
          <button type="button" className={estilos.botonSecundario} onClick={limpiarCompletadas}>
            Borrar completadas ({contadores.completadas})
          </button>
        )}
      </section>
    </div>
  )
}
