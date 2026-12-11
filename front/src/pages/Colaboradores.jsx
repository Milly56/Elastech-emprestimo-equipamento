import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import * as colaboradoresApi from '../api/colaboradores.js'
import Button from '../components/Button.jsx'
import DataTable from '../components/DataTable.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SearchInput from '../components/SearchInput.jsx'
import useFetch from '../hooks/useFetch.js'

export default function Colaboradores() {
  const { data, loading, error, reload } = useFetch(colaboradoresApi.listar, [])
  const [busca, setBusca] = useState('')
  const listaColaboradores = Array.isArray(data) ? data : []
  const rows = useMemo(
    () =>
      listaColaboradores.filter((item) =>
        `${item.nome} ${item.email}`.toLocaleLowerCase('pt-BR').includes(busca.toLocaleLowerCase('pt-BR')),
      ),
    [listaColaboradores, busca],
  )
  const columns = [
    { header: 'ID', render: (item) => <span className="font-semibold text-muted">#{item.id}</span> },
    { header: 'Nome', render: (item) => <span className="font-semibold">{item.nome}</span> },
    { header: 'E-mail', accessor: 'email' },
    { header: 'Cidade / UF', render: (item) => item.cidade && item.uf ? `${item.cidade}/${item.uf}` : '-' },
    { header: 'CEP', render: (item) => item.cep || '-' },
  ]

  return (
    <>
      <PageHeader
        title="Colaboradores"
        description="Consulte as pessoas cadastradas no sistema."
        action={<Button as={Link} to="/colaboradores/novo" variant="warning"><Plus size={18} aria-hidden="true" /> Novo Colaborador</Button>}
      />
      <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
        <div className="border-b border-line p-4 sm:p-5">
          <SearchInput value={busca} onChange={setBusca} placeholder="Buscar colaborador..." className="max-w-md" />
        </div>
        <DataTable
          columns={columns}
          rows={rows}
          loading={loading}
          error={error}
          onRetry={reload}
          emptyMessage={busca ? 'Nenhum colaborador corresponde à busca.' : 'Nenhum colaborador cadastrado.'}
        />
      </section>
    </>
  )
}
