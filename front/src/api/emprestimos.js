import { get, post, put } from './http.js'

export async function listar({ atrasados } = {}) {
  return get('/emprestimos', atrasados ? { atrasados: true } : undefined)
}

export async function buscar(id) {
  return get(`/emprestimos/${encodeURIComponent(id)}`)
}

export async function emprestar({ equipamentoId, colaboradorId }) {
  return post('/emprestimos', { equipamentoId, colaboradorId })
}

export async function devolver(id) {
  return put(`/emprestimos/${encodeURIComponent(id)}/devolucao`)
}
