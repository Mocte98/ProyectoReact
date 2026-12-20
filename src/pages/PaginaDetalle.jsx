import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import FormularioTarea from '../components/FormularioTarea.jsx'
import EtiquetaPrioridad from '../components/EtiquetaPrioridad.jsx'
import { useTareas } from '../hooks/useTareas'
import estilos from './Paginas.module.css'

const formatoFecha = new Intl.DateTimeFormat('es-MX', { dateStyle: 'long', timeStyle: 'short' })

// Ruta "/tarea/:id": ver el detalle de una tarea, editarla, completarla o eliminarla.
export default function PaginaDetalle() {
  const { id } = useParams()
  const navegar = useNavigate()
  const { tareas, editarTarea, alternarTarea, eliminarTarea } = useTareas()
  const [mensaje, setMensaje] = useState('')

  const tarea = tareas.find((t) => t.id === id)

  if (!tarea) {
    return (
      <div className={estilos.pagina}>
        <h1 className={estilos.titulo}>Tarea no encontrada</h1>
        <p>Puede que se haya eliminado.</p>
        <Link to="/" className={estilos.enlace}>
          ← Volver a mis tareas
        </Link>
      </div>
    )
  }

  function guardarCambios(datos) {
    editarTarea(tarea.id, datos)
    setMensaje('Cambios guardados.')
  }

  function manejarEliminar() {
    eliminarTarea(tarea.id)
    navegar('/')
  }

  return (
    <div className={estilos.pagina}>
      <Link to="/" className={estilos.enlace}>
        ← Volver a mis tareas
      </Link>

      <article className={estilos.tarjeta}>
        <div className={estilos.barra}>
          <h1 className={estilos.titulo}>{tarea.titulo}</h1>
          <EtiquetaPrioridad prioridad={tarea.prioridad} />
        </div>

        {tarea.descripcion ? (
          <p className={estilos.descripcion}>{tarea.descripcion}</p>
        ) : (
          <p className={estilos.textoSuave}>Sin descripción.</p>
        )}

        <dl className={estilos.datos}>
          <div>
            <dt>Estado</dt>
            <dd className={tarea.completada ? estilos.hecha : estilos.pendiente}>
              {tarea.completada ? 'Completada' : 'Pendiente'}
            </dd>
          </div>
          <div>
            <dt>Creada</dt>
            <dd>{formatoFecha.format(new Date(tarea.creadaEn))}</dd>
          </div>
        </dl>

        <div className={estilos.acciones}>
          <button type="button" className={estilos.botonPrimario} onClick={() => alternarTarea(tarea.id)}>
            {tarea.completada ? 'Marcar como pendiente' : 'Marcar como completada'}
          </button>
          <button type="button" className={estilos.botonPeligro} onClick={manejarEliminar}>
            Eliminar tarea
          </button>
        </div>
      </article>

      {/* key: si cambia la tarea, el formulario se reinicia con sus valores */}
      <FormularioTarea
        key={tarea.id}
        encabezado="Editar tarea"
        valoresIniciales={{
          titulo: tarea.titulo,
          descripcion: tarea.descripcion,
          prioridad: tarea.prioridad,
        }}
        onGuardar={guardarCambios}
        textoBoton="Guardar cambios"
        limpiarAlGuardar={false}
      />

      <p className={estilos.mensaje} role="status">
        {mensaje}
      </p>
    </div>
  )
}
