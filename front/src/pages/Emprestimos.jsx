import { ArrowLeftRight, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import * as emprestimosApi from '../api/emprestimos.js'
import Button from '../components/Button.jsx'
import DataTable from '../components/DataTable.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SearchInput from '../components/SearchInput.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import useFetch from '../hooks/useFetch.js'
import formatarData from '../utils/formatarData.js'

export default function Emprestimos() {
  const [busca, setBusca] = useState('')
  const [filtro, setFiltro] = useState('todos')
  const navigate = useNavigate()
  const { data, loading, error, reload } = useFetch(
    () => emprestimosApi.listar({ atrasados: filtro === 'atrasados' }),
    [filtro],
  )
  const listaEmprestimos = Array.isArray(data) ? data : []
  const rows = useMemo(
    () =>
      listaEmprestimos.filter((item) =>
        `${item.colaborador?.nome ?? '-'} ${item.equipamento?.nome ?? '-'} ${item.equipamento?.patrimonio ?? '-'}`
          .toLocaleLowerCase('pt-BR')
          .includes(busca.toLocaleLowerCase('pt-BR')),
      ),
    [listaEmprestimos, busca],
  )
  const columns = [
    { header: '#', render: (item) => <span className="font-semibold text-primary">#{item.id}</span> },
    { header: 'Colaborador', render: (item) => <span className="font-semibold">{item.colaborador?.nome ?? '-'}</span> },
    { header: 'Equipamento', render: (item) => item.equipamento?.nome ?? '-' },
    { header: 'Empréstimo', render: (item) => formatarData(item.dataEmprestimo) },
    { header: 'Previsão', render: (item) => formatarData(item.dataPrevistaDevolucao) },
    { header: 'Status', render: (item) => <StatusBadge emprestimo={item} /> },
  ]

  return (
    <>
      <PageHeader
        title="Empréstimos"
        description="Acompanhe os empréstimos e as datas de devolução."
        action={<Button as={Link} to="/emprestimos/novo" variant="warning"><Plus size={18} aria-hidden="true" /> Novo Empréstimo</Button>}
      />
      <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
        <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:p-5">
          <SearchInput value={busca} onChange={setBusca} placeholder="Buscar por colaborador ou equipamento..." className="sm:max-w-md" />
          <label className="sr-only" htmlFor="filtro-emprestimos">Filtrar empréstimos</label>
          <select
            id="filtro-emprestimos"
            value={filtro}
            onChange={(event) => setFiltro(event.target.value)}
            className="min-h-11 rounded-xl border border-line bg-white px-4 text-sm font-semibold text-ink"
          >
            <option value="todos">Todos</option>
            <option value="atrasados">Atrasados</option>
          </select>
        </div>
        <DataTable
          columns={columns}
          rows={rows}
          loading={loading}
          error={error}
          onRetry={reload}
          emptyMessage={filtro === 'atrasados' ? 'Nenhum empréstimo atrasado.' : 'Nenhum empréstimo encontrado.'}
          onRowClick={(item) => navigate(`/emprestimos/${item.id}`)}
        />
      </section>
      <p className="mt-4 flex items-center gap-2 text-xs text-muted">
        <ArrowLeftRight size={14} aria-hidden="true" /> Selecione uma linha para ver os detalhes do empréstimo.
      </p>
    </>
  )
}
