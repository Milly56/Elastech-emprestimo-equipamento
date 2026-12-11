import { get, post } from './http.js'

export async function listar() {
  return get('/colaboradores')
}

export async function buscar(id) {
  return get(`/colaboradores/${encodeURIComponent(id)}`)
}

export async function cadastrar({ nome, email, cep, numero }) {
  return post('/colaboradores', { nome, email, cep, numero })
}

export async function listarEmprestimos(id) {
  return get(`/colaboradores/${encodeURIComponent(id)}/emprestimos`)
}
