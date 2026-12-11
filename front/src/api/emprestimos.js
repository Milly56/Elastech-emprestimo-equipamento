import * as colaboradoresApi from './colaboradores.js'
import * as equipamentosApi from './equipamentos.js'
import { get, post, put } from './http.js'

async function completarRelacionamentos(emprestimo) {
  if (!emprestimo || typeof emprestimo !== 'object') return emprestimo

  const [equipamento, colaborador] = await Promise.all([
    emprestimo.equipamento ??
      (emprestimo.equipamentoId == null ? null : equipamentosApi.buscar(emprestimo.equipamentoId)),
    emprestimo.colaborador ??
      (emprestimo.colaboradorId == null ? null : colaboradoresApi.buscar(emprestimo.colaboradorId)),
  ])

  return { ...emprestimo, equipamento, colaborador }
}

async function completarLista(emprestimos) {
  if (!Array.isArray(emprestimos)) return emprestimos

  const precisaCompletar = emprestimos.some(
    (emprestimo) =>
      emprestimo &&
      ((!emprestimo.equipamento && emprestimo.equipamentoId != null) ||
        (!emprestimo.colaborador && emprestimo.colaboradorId != null)),
  )
  if (!precisaCompletar) return emprestimos

  const [equipamentos, colaboradores] = await Promise.all([
    equipamentosApi.listar(),
    colaboradoresApi.listar(),
  ])
  const equipamentosPorId = new Map(
    (Array.isArray(equipamentos) ? equipamentos : []).map((item) => [item.id, item]),
  )
  const colaboradoresPorId = new Map(
    (Array.isArray(colaboradores) ? colaboradores : []).map((item) => [item.id, item]),
  )

  return emprestimos.map((emprestimo) => {
    if (!emprestimo || typeof emprestimo !== 'object') return emprestimo

    return {
      ...emprestimo,
      equipamento:
        emprestimo.equipamento ??
        (emprestimo.equipamentoId == null
          ? null
          : equipamentosPorId.get(emprestimo.equipamentoId) ?? null),
      colaborador:
        emprestimo.colaborador ??
        (emprestimo.colaboradorId == null
          ? null
          : colaboradoresPorId.get(emprestimo.colaboradorId) ?? null),
    }
  })
}

export async function listar({ atrasados } = {}) {
  const emprestimos = await get('/emprestimos', atrasados ? { atrasados: true } : undefined)
  return completarLista(emprestimos)
}

export async function buscar(id) {
  return completarRelacionamentos(await get(`/emprestimos/${encodeURIComponent(id)}`))
}

export async function emprestar({ equipamentoId, colaboradorId }) {
  return completarRelacionamentos(await post('/emprestimos', { equipamentoId, colaboradorId }))
}

export async function devolver(id) {
  return completarRelacionamentos(await put(`/emprestimos/${encodeURIComponent(id)}/devolucao`))
}
