import { afterEach, describe, expect, it, vi } from 'vitest'
import { handleError, UserError } from '../src/services/error-handler'

describe('handleError', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('muestra el mensaje y lo borra a los 5 segundos', () => {
    vi.useFakeTimers()
    const vm = { errorMessage: '' }

    handleError(new UserError('No existe'), vm)
    expect(vm.errorMessage).toBe('No existe')

    vi.advanceTimersByTime(5000)
    expect(vm.errorMessage).toBe('')
  })

  it('loguea solo los errores que no son del usuario', () => {
    const consola = vi.spyOn(console, 'error').mockImplementation(() => {})

    handleError(new UserError('No existe'), { errorMessage: '' })
    expect(consola).not.toHaveBeenCalled()

    handleError(new Error('Se cayo el servidor'), { errorMessage: '' })
    expect(consola).toHaveBeenCalledOnce()
  })
})
