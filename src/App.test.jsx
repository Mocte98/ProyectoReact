import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderizarApp } from './test/utils'
import { CLAVE_TAREAS } from './context/TareasProvider'

async function agregar(usuario, titulo) {
  await usuario.type(screen.getByLabelText(/título/i), titulo)
  await usuario.click(screen.getByRole('button', { name: /agregar tarea/i }))
}

describe('App de tareas', () => {
  it('crea una tarea y la guarda en localStorage', async () => {
    const usuario = userEvent.setup()
    renderizarApp()

    await agregar(usuario, 'Comprar pan')

    const lista = screen.getByRole('list', { name: /lista de tareas/i })
    expect(within(lista).getByText('Comprar pan')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem(CLAVE_TAREAS))[0].titulo).toBe('Comprar pan')
  })

  it('muestra un error si el título está vacío', async () => {
    const usuario = userEvent.setup()
    renderizarApp()

    await usuario.click(screen.getByRole('button', { name: /agregar tarea/i }))

    expect(screen.getByRole('alert')).toHaveTextContent(/escribe un título/i)
    expect(screen.getByLabelText(/título/i)).toHaveAttribute('aria-invalid', 'true')
  })

  it('completa, filtra y elimina tareas', async () => {
    const usuario = userEvent.setup()
    renderizarApp()
    await agregar(usuario, 'Tarea A')
    await agregar(usuario, 'Tarea B')

    await usuario.click(screen.getByLabelText(/marcar «tarea a» como completada/i))

    await usuario.click(screen.getByRole('button', { name: /^pendientes/i }))
    expect(screen.queryByText('Tarea A')).not.toBeInTheDocument()
    expect(screen.getByText('Tarea B')).toBeInTheDocument()

    await usuario.click(screen.getByRole('button', { name: /^completadas/i }))
    expect(screen.getByText('Tarea A')).toBeInTheDocument()
    expect(screen.queryByText('Tarea B')).not.toBeInTheDocument()

    await usuario.click(screen.getByRole('button', { name: /eliminar «tarea a»/i }))
    expect(screen.getByText(/todavía no completas ninguna tarea/i)).toBeInTheDocument()
  })

  it('edita una tarea desde la página de detalle', async () => {
    localStorage.setItem(
      CLAVE_TAREAS,
      JSON.stringify([
        { id: 'abc', titulo: 'Original', descripcion: '', prioridad: 'media', completada: false, creadaEn: new Date().toISOString() },
      ]),
    )
    const usuario = userEvent.setup()
    renderizarApp('/tarea/abc')

    expect(screen.getByRole('heading', { level: 1, name: 'Original' })).toBeInTheDocument()

    const campo = screen.getByLabelText(/título/i)
    await usuario.clear(campo)
    await usuario.type(campo, 'Editada')
    await usuario.click(screen.getByRole('button', { name: /guardar cambios/i }))

    expect(screen.getByRole('heading', { level: 1, name: 'Editada' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(/cambios guardados/i)
  })

  it('muestra la página 404 en una ruta desconocida', () => {
    renderizarApp('/no-existe')
    expect(screen.getByRole('heading', { name: /página no encontrada/i })).toBeInTheDocument()
  })
})
