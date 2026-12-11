import { del, get, post, put } from './http.js'

export async function listar({ tipo, disponivel } = {}) {
  return get('/equipamentos', { tipo, disponivel })
}

export async function buscar(id) {
  return get(`/equipamentos/${encodeURIComponent(id)}`)
}

export async function cadastrar({ patrimonio, nome, tipo }) {
  return post('/equipamentos', { patrimonio, nome, tipo })
}

export async function atualizar(id, { patrimonio, nome, tipo }) {
  return put(`/equipamentos/${encodeURIComponent(id)}`, { patrimonio, nome, tipo })
}

export async function remover(id) {
  return del(`/equipamentos/${encodeURIComponent(id)}`)
}
