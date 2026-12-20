import { useId, useRef, useState } from 'react'
import estilos from './FormularioTarea.module.css'

const VALORES_VACIOS = { titulo: '', descripcion: '', prioridad: 'media' }

// Formulario reutilizable: se usa para CREAR (página principal) y para EDITAR (página de detalle).
export default function FormularioTarea({
  valoresIniciales = VALORES_VACIOS,
  onGuardar,
  textoBoton = 'Agregar tarea',
  limpiarAlGuardar = true,
  encabezado,
}) {
  const [valores, setValores] = useState(valoresIniciales)
  const [error, setError] = useState('')
  const refTitulo = useRef(null)
  const id = useId() // ids únicos para asociar cada <label> con su campo

  function manejarCambio(evento) {
    const { name, value } = evento.target
    setValores((anteriores) => ({ ...anteriores, [name]: value }))
    if (name === 'titulo' && value.trim()) setError('')
  }

  function manejarEnvio(evento) {
    evento.preventDefault()
    if (!valores.titulo.trim()) {
      setError('Escribe un título para la tarea.')
      refTitulo.current?.focus()
      return
    }
    onGuardar(valores)
    if (limpiarAlGuardar) {
      setValores(VALORES_VACIOS)
      refTitulo.current?.focus()
    }
  }

  return (
    <form className={estilos.formulario} onSubmit={manejarEnvio} noValidate aria-labelledby={`${id}-encabezado`}>
      <h2 id={`${id}-encabezado`} className={estilos.encabezado}>
        {encabezado}
      </h2>

      <div className={estilos.campo}>
        <label htmlFor={`${id}-titulo`}>
          Título <span aria-hidden="true">*</span>
        </label>
        <input
          ref={refTitulo}
          id={`${id}-titulo`}
          name="titulo"
          type="text"
          value={valores.titulo}
          onChange={manejarCambio}
          placeholder="Ej. Estudiar para el examen"
          maxLength={100}
          required
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        {error && (
          <p id={`${id}-error`} className={estilos.error} role="alert">
            {error}
          </p>
        )}
      </div>

      <div className={estilos.campo}>
        <label htmlFor={`${id}-descripcion`}>Descripción (opcional)</label>
        <textarea
          id={`${id}-descripcion`}
          name="descripcion"
          rows={3}
          value={valores.descripcion}
          onChange={manejarCambio}
          placeholder="Detalles, pasos o notas"
        />
      </div>

      <div className={estilos.fila}>
        <div className={estilos.campo}>
          <label htmlFor={`${id}-prioridad`}>Prioridad</label>
          <select id={`${id}-prioridad`} name="prioridad" value={valores.prioridad} onChange={manejarCambio}>
            <option value="alta">Alta</option>
            <option value="media">Media</option>
            <option value="baja">Baja</option>
          </select>
        </div>

        <button type="submit" className={estilos.boton}>
          {textoBoton}
        </button>
      </div>
    </form>
  )
}
