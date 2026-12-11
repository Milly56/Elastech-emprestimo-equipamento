export default function statusDoEmprestimo(emprestimo) {
  if (emprestimo?.dataDevolucao) return 'Devolvido'
  if (emprestimo?.atrasado) return 'Atrasado'
  return 'Ativo'
}
