import statusDoEmprestimo from '../utils/statusDoEmprestimo.js'

export default function StatusBadge({ status, emprestimo }) {
  const texto = status ?? statusDoEmprestimo(emprestimo)
  const classes =
    texto === 'Disponível' || texto === 'Ativo'
      ? 'bg-success-bg text-success-text'
      : texto === 'Emprestado' || texto === 'Atrasado'
        ? 'bg-warning-bg text-warning-text'
        : 'bg-neutral-bg text-neutral-text'

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${classes}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {texto}
    </span>
  )
}
