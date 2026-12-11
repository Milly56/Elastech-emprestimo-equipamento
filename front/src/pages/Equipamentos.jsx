import { Filter, Pencil, Plus, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import * as equipamentosApi from '../api/equipamentos.js'
import Button from '../components/Button.jsx'
import DataTable from '../components/DataTable.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SearchInput from '../components/SearchInput.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { useToast } from '../components/Toast.jsx'
import useFetch from '../hooks/useFetch.js'
import rotuloTipo from '../utils/rotuloTipo.js'

const tipos = ['NOTEBOOK', 'MONITOR', 'MOUSE', 'TECLADO', 'HEADSET', 'OUTRO']

export default function Equipamentos() {
  const [busca, setBusca] = useState('')
  const [mostrarFiltros, setMostrarFiltros] = useState(false)
  const [tipo, setTipo] = useState('')
  const [disponibilidade, setDisponibilidade] = useState('')
  const [chave, setChave] = useState(0)
  const toast = useToast()
  const { data, loading, error, reload } = useFetch(
    () => equipamentosApi.listar({
      tipo: tipo || undefined,
      disponivel: disponibilidade === '' ? undefined : disponibilidade === 'true',
    }),
    [tipo, disponibilidade, chave],
  )
  const listaEquipamentos = Array.isArray(data) ? data : []
  const rows = useMemo(
    () =>
      listaEquipamentos.filter((item) =>
        `${item.nome} ${item.patrimonio}`.toLocaleLowerCase('pt-BR').includes(busca.toLocaleLowerCase('pt-BR')),
      ),
    [listaEquipamentos, busca],
  )
  const columns = [
    { header: 'Patrimônio', render: (item) => <span className="font-semibold text-primary">{item.patrimonio}</span> },
    { header: 'Equipamento', render: (item) => <span className="font-semibold">{item.nome}</span> },
    { header: 'Categoria', render: (item) => rotuloTipo(item.tipo) },
    { header: 'Status', render: (item) => <StatusBadge status={item.disponivel ? 'Disponível' : 'Emprestado'} /> },
    {
      header: 'Ações',
      className: 'text-right',
      cellClassName: 'text-right',
      render: (item) => (
        <div className="flex justify-end gap-1">
          <Link
            to={`/equipamentos/${item.id}/editar`}
            aria-label={`Editar ${item.nome}`}
            onClick={(event) => event.stopPropagation()}
            className="rounded-lg p-2 text-muted transition hover:bg-page hover:text-primary"
          >
            <Pencil size={17} aria-hidden="true" />
          </Link>
          <button
            type="button"
            aria-label={`Excluir ${item.nome}`}
            onClick={(event) => { event.stopPropagation(); excluir(item) }}
            className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
          >
            <Trash2 size={17} aria-hidden="true" />
          </button>
        </div>
      ),
    },
  ]

  async function excluir(equipamento) {
    if (!window.confirm(`Deseja excluir o equipamento ${equipamento.patrimonio}?`)) return
    try {
      await equipamentosApi.remover(equipamento.id)
      toast('Equipamento excluído com sucesso.')
      setChave((atual) => atual + 1)
    } catch (erroRemocao) {
      toast(erroRemocao.message, 'error')
    }
  }

  return (
    <>
      <PageHeader
        title="Equipamentos"
        description="Gerencie o patrimônio e a disponibilidade dos equipamentos."
        action={<Button as={Link} to="/equipamentos/novo" variant="warning"><Plus size={18} aria-hidden="true" /> Novo Equipamento</Button>}
      />
      <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
        <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:p-5">
          <SearchInput value={busca} onChange={setBusca} placeholder="Buscar por nome ou patrimônio..." className="sm:max-w-md" />
          <Button variant="secondary" onClick={() => setMostrarFiltros((mostrar) => !mostrar)} aria-expanded={mostrarFiltros}>
            <Filter size={17} aria-hidden="true" /> Filtrar
          </Button>
        </div>
        {mostrarFiltros && (
          <div className="grid gap-4 border-b border-line bg-page/50 p-4 sm:grid-cols-2 sm:p-5">
            <label className="grid gap-2 text-sm font-semibold text-ink">
              Tipo
              <select value={tipo} onChange={(event) => setTipo(event.target.value)} className="min-h-11 rounded-xl border border-line bg-white px-3 text-sm font-normal">
                <option value="">Todos os tipos</option>
                {tipos.map((item) => <option key={item} value={item}>{rotuloTipo(item)}</option>)}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold text-ink">
              Disponibilidade
              <select value={disponibilidade} onChange={(event) => setDisponibilidade(event.target.value)} className="min-h-11 rounded-xl border border-line bg-white px-3 text-sm font-normal">
                <option value="">Todas</option>
                <option value="true">Disponíveis</option>
                <option value="false">Emprestados</option>
              </select>
            </label>
          </div>
        )}
        <DataTable
          columns={columns}
          rows={rows}
          loading={loading}
          error={error}
          onRetry={reload}
          emptyMessage="Nenhum equipamento encontrado."
        />
      </section>
    </>
  )
}
