import { ArrowUpRight, ArrowLeftRight, Package, Plus, Users } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import * as colaboradoresApi from '../api/colaboradores.js'
import * as equipamentosApi from '../api/equipamentos.js'
import * as emprestimosApi from '../api/emprestimos.js'
import Button from '../components/Button.jsx'
import DataTable from '../components/DataTable.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatCard from '../components/StatCard.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import useFetch from '../hooks/useFetch.js'
import formatarData from '../utils/formatarData.js'

export default function Inicio() {
  const navigate = useNavigate()
  const colaboradores = useFetch(colaboradoresApi.listar, [])
  const equipamentos = useFetch(() => equipamentosApi.listar(), [])
  const emprestimos = useFetch(() => emprestimosApi.listar(), [])
  const listaColaboradores = Array.isArray(colaboradores.data) ? colaboradores.data : []
  const listaEquipamentos = Array.isArray(equipamentos.data) ? equipamentos.data : []
  const listaEmprestimos = Array.isArray(emprestimos.data) ? emprestimos.data : []
  const erro = colaboradores.error || equipamentos.error || emprestimos.error
  const carregando = colaboradores.loading || equipamentos.loading || emprestimos.loading
  const recentes = [...listaEmprestimos].sort((a, b) => b.id - a.id).slice(0, 3)
  const quantidadeAtrasados = listaEmprestimos.filter(
    (item) => item.atrasado && !item.dataDevolucao,
  ).length

  const colunas = [
    { header: '#', render: (item) => <span className="font-semibold text-primary">#{item.id}</span> },
    { header: 'Colaborador', render: (item) => <span className="font-semibold">{item.colaborador?.nome ?? '-'}</span> },
    { header: 'Equipamento', render: (item) => item.equipamento?.nome ?? '-' },
    { header: 'Previsão', render: (item) => formatarData(item.dataPrevistaDevolucao) },
    { header: 'Status', render: (item) => <StatusBadge emprestimo={item} /> },
  ]

  return (
    <>
      <PageHeader
        title="Início"
        description="Olá! Gerencie colaboradores, equipamentos e empréstimos."
        action={
          <Button as={Link} to="/emprestimos/novo" variant="warning">
            <Plus size={18} aria-hidden="true" /> Novo Empréstimo
          </Button>
        }
      />
      {erro && (
        <div className="mb-5 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800" role="alert">
          <span>{erro.message}</span>
          <button type="button" className="font-semibold underline" onClick={() => { colaboradores.reload(); equipamentos.reload(); emprestimos.reload() }}>
            Tentar novamente
          </button>
        </div>
      )}
      {!carregando && quantidadeAtrasados > 0 && (
        <div className="mb-5 rounded-xl border border-warning-bg bg-warning-bg px-4 py-3 text-sm font-medium text-warning-text" role="status">
          Você tem {quantidadeAtrasados} {quantidadeAtrasados === 1 ? 'empréstimo atrasado' : 'empréstimos atrasados'}.
        </div>
      )}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-label="Resumo">
        <StatCard label="Colaboradores" value={carregando || colaboradores.error ? '—' : listaColaboradores.length} icon={Users} detail="Pessoas cadastradas" />
        <StatCard label="Equipamentos" value={carregando || equipamentos.error ? '—' : listaEquipamentos.length} icon={Package} detail="Itens no patrimônio" />
        <StatCard label="Empréstimos" value={carregando || emprestimos.error ? '—' : listaEmprestimos.length} icon={ArrowLeftRight} detail="Registros realizados" />
      </section>

      <section className="mt-8 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
        <div className="flex flex-col gap-3 border-b border-line px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-ink">Empréstimos Recentes</h2>
            <p className="mt-1 text-sm text-muted">Acompanhe as últimas movimentações.</p>
          </div>
          <Link to="/emprestimos" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            Ver todos <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <DataTable
          columns={colunas}
          rows={recentes}
          loading={carregando}
          error={erro}
          onRetry={() => { colaboradores.reload(); equipamentos.reload(); emprestimos.reload() }}
          emptyMessage="Ainda não há empréstimos cadastrados."
          onRowClick={(item) => navigate(`/emprestimos/${item.id}`)}
        />
      </section>
    </>
  )
}
