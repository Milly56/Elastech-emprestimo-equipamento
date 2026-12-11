const baseUrl = (import.meta.env.VITE_API_URL || 'http://localhost:8080').replace(/\/+$/, '')

const mensagensPorStatus = {
  400: 'Requisição inválida',
  404: 'Não encontrado',
  409: 'Operação não permitida',
  500: 'Erro interno do servidor',
}

function urlComQuery(path, query) {
  const parametros = new URLSearchParams()

  for (const [chave, valor] of Object.entries(query ?? {})) {
    if (valor === undefined || valor === null || valor === '') continue
    parametros.set(chave, String(valor))
  }

  const consulta = parametros.toString()
  return `${baseUrl}${path}${consulta ? `?${consulta}` : ''}`
}

function mensagemGenerica(status) {
  return mensagensPorStatus[status] ?? `Erro na requisição (HTTP ${status})`
}

async function requisitar(metodo, path, { query, body } = {}) {
  const headers = {
    'Content-Type': 'application/json',
  }
  // TODO JWT: guardar o token de autenticação e anexá-lo no header Authorization.

  let resposta
  try {
    resposta = await fetch(urlComQuery(path, query), {
      method: metodo,
      headers,
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    })
  } catch {
    throw new Error('Não foi possível conectar à API. Verifique se o servidor está rodando.')
  }

  if (resposta.status === 204) return null

  const texto = await resposta.text()
  if (!texto.trim()) {
    if (!resposta.ok) throw new Error(mensagemGenerica(resposta.status))
    return null
  }

  let dados
  try {
    dados = JSON.parse(texto)
  } catch {
    if (!resposta.ok) throw new Error(mensagemGenerica(resposta.status))
    throw new Error('A API retornou uma resposta inválida.')
  }

  if (!resposta.ok) {
    const mensagem =
      typeof dados?.message === 'string' && dados.message.trim()
        ? dados.message
        : mensagemGenerica(resposta.status)
    throw new Error(mensagem)
  }

  return dados
}

export function get(path, query) {
  return requisitar('GET', path, { query })
}

export function post(path, body) {
  return requisitar('POST', path, { body })
}

export function put(path, body) {
  return requisitar('PUT', path, { body })
}

export function del(path) {
  return requisitar('DELETE', path)
}
