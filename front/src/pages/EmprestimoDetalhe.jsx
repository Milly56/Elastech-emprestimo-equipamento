import { ArrowLeft, CalendarDays, Package, RotateCcw, UserRound } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import * as emprestimosApi from '../api/emprestimos.js'
import Button from '../components/Button.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { useToast } from '../components/Toast.jsx'
import useFetch from '../hooks/useFetch.js'
import formatarData from '../utils/formatarData.js'
import rotuloTipo from '../utils/rotuloTipo.js'

function LinhaDetalhe({ icon: Icon, label, children }) {
  return (
    <div className="flex gap-4 border-b border-line py-5 last:border-0">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-page text-primary">
        <Icon size={20} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
        <div className="mt-1 text-sm font-semibold text-ink">{children}</div>
      </div>
    </div>
  )
}

export default function EmprestimoDetalhe() {
  const { id } = useParams()
  const { data, loading, error, reload } = useFetch(() => emprestimosApi.buscar(id), [id])
  const toast = useToast()

  async function devolver() {
    try {
      await emprestimosApi.devolver(id)
      toast('Devolução registrada com sucesso.')
      reload()
    } catch (erroDevolucao) {
      toast(erroDevolucao.message, 'error')
    }
  }

  if (loading) return <div role="status" className="rounded-2xl bg-white p-10 text-center text-muted">Carregando empréstimo...</div>
  if (error) {
    return (
      <section role="alert" className="rounded-2xl bg-white p-8 text-center shadow-card">
        <p className="text-muted">{error.message}</p>
        <div className="mt-5 flex justify-center gap-3">
          <Button variant="secondary" onClick={reload}>Tentar novamente</Button>
          <Button as={Link} to="/emprestimos" variant="ghost">Voltar</Button>
        </div>
      </section>
    )
  }
  if (!data) return <div className="rounded-2xl bg-white p-10 text-center text-muted">Empréstimo não encontrado.</div>

  return (
    <>
      <Link to="/emprestimos" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-primary">
        <ArrowLeft size={17} aria-hidden="true" /> Voltar para empréstimos
      </Link>
      <PageHeader
        title={`Empréstimo #${data.id}`}
        description="Confira as informações e o prazo de devolução."
        action={<StatusBadge emprestimo={data} />}
      />
      <section className="max-w-3xl rounded-2xl border border-line bg-white p-5 shadow-card sm:p-8">
        <LinhaDetalhe icon={UserRound} label="Colaborador">
          <span>{data.colaborador?.nome ?? '-'}</span>
          <span className="mt-1 block font-normal text-muted">{data.colaborador?.email ?? '-'}</span>
        </LinhaDetalhe>
        <LinhaDetalhe icon={Package} label="Equipamento">
          <span>{data.equipamento?.nome ?? '-'}</span>
          <span className="mt-1 block font-normal text-muted">
            {data.equipamento?.patrimonio ?? '-'} · {rotuloTipo(data.equipamento?.tipo)}
          </span>
        </LinhaDetalhe>
        <LinhaDetalhe icon={CalendarDays} label="Empréstimo">
          {formatarData(data.dataEmprestimo)}
        </LinhaDetalhe>
        <LinhaDetalhe icon={CalendarDays} label="Previsão de devolução">
          {formatarData(data.dataPrevistaDevolucao)}
        </LinhaDetalhe>
        {data.dataDevolucao && (
          <LinhaDetalhe icon={RotateCcw} label="Data de devolução">
            {formatarData(data.dataDevolucao)}
          </LinhaDetalhe>
        )}
        <div className="mt-5 border-t border-line pt-5">
          <Button onClick={devolver} disabled={Boolean(data.dataDevolucao)}>
            <RotateCcw size={17} aria-hidden="true" />
            {data.dataDevolucao ? 'Devolução registrada' : 'Registrar Devolução'}
          </Button>
        </div>
      </section>
    </>
  )
}
