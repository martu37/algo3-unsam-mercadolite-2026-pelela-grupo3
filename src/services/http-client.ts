import { UserError } from './error-handler'

const API_BASE_URL = 'https://dummyjson.com'

export async function getJSON<T>(path: string): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}${path}`)
  } catch (error) {
    throw connectionError(error)
  }

  if (!response.ok) {
    const body = await response.text().catch(() => '')
    throw errorFrom(response, body)
  }

  try {
    return (await response.json()) as T
  } catch (error) {
    throw connectionError(error)
  }
}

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
