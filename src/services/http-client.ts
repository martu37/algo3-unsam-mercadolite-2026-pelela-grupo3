import { UserError } from './error-handler'

export const API_BASE_URL = 'https://dummyjson.com'
export const BACKEND_URL = 'http://localhost:9000'

async function request<T>(url: string, init: RequestInit = {}): Promise<T> {
  let response: Response
  try {
    response = await fetch(url, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...init.headers },
    })
  } catch (error) {
    throw connectionError(error)
  }

  if (!response.ok) {
    const body = await response.text().catch(() => '')
    throw errorFrom(response, body)
  }

  if (response.status === 204) return undefined as T

  try {
    return (await response.json()) as T
  } catch (error) {
    throw connectionError(error)
  }
}

export const getJSON = <T>(url: string): Promise<T> => request<T>(url)
export const postJSON = <T>(url: string, body: unknown): Promise<T> =>
  request<T>(url, { method: 'POST', body: JSON.stringify(body) })
export const patchJSON = <T>(url: string, body?: unknown): Promise<T> =>
  request<T>(url, { method: 'PATCH', body: body === undefined ? undefined : JSON.stringify(body) })

function connectionError(cause: unknown): Error {
  return new Error('No pudimos conectar con el servidor. Probá de nuevo en unos minutos.', {
    cause,
  })
}

function errorFrom(response: Response, body: string): Error {
  const detail = detailFrom(body)
  if (response.status < 500) {
    return new UserError(detail ?? `No se encontró lo que buscás (error ${response.status}).`)
  }
  return new Error('Ocurrió un error en el servidor. Probá de nuevo en unos minutos.', {
    cause: new Error(`HTTP ${response.status}${detail ? `: ${detail}` : ''}`),
  })
}

function detailFrom(body: string): string | undefined {
  if (!body) {
    return undefined
  }
  try {
    const { error, message } = JSON.parse(body) as { error?: string; message?: string }
    return message || error || body
  } catch {
    return body
  }
}
