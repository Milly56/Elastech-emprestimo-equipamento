import { ArrowLeft, Info } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import * as colaboradoresApi from '../api/colaboradores.js'
import * as equipamentosApi from '../api/equipamentos.js'
import * as emprestimosApi from '../api/emprestimos.js'
import Button from '../components/Button.jsx'
import FormField, { inputClasses } from '../components/FormField.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useToast } from '../components/Toast.jsx'
import useFetch from '../hooks/useFetch.js'
import rotuloTipo from '../utils/rotuloTipo.js'

export default function EmprestimoForm() {
  const colaboradores = useFetch(colaboradoresApi.listar, [])
  const equipamentos = useFetch(() => equipamentosApi.listar({ disponivel: true }), [])
  const [form, setForm] = useState({ colaboradorId: '', equipamentoId: '' })
  const [errors, setErrors] = useState({})
  const [salvando, setSalvando] = useState(false)
  const navigate = useNavigate()
  const toast = useToast()
  const erroCarga = colaboradores.error || equipamentos.error
  const carregando = colaboradores.loading || equipamentos.loading
  const listaColaboradores = Array.isArray(colaboradores.data) ? colaboradores.data : []
  const listaEquipamentos = Array.isArray(equipamentos.data) ? equipamentos.data : []

  function atualizarCampo(event) {
    setForm((atual) => ({ ...atual, [event.target.name]: event.target.value }))
    setErrors((atual) => ({ ...atual, [event.target.name]: '' }))
  }

  async function registrar(event) {
    event.preventDefault()
    const novosErros = {}
    if (!form.colaboradorId) novosErros.colaboradorId = 'Selecione um colaborador.'
    if (!form.equipamentoId) novosErros.equipamentoId = 'Selecione um equipamento.'
    setErrors(novosErros)
    if (Object.keys(novosErros).length) return

    setSalvando(true)
    try {
      const emprestimo = await emprestimosApi.emprestar({
        equipamentoId: Number(form.equipamentoId),
        colaboradorId: Number(form.colaboradorId),
      })
      toast('Empréstimo registrado com sucesso.')
      navigate(`/emprestimos/${emprestimo.id}`)
    } catch (erroRegistro) {
      toast(erroRegistro.message, 'error')
    } finally {
      setSalvando(false)
    }
  }

  if (carregando) return <div role="status" className="rounded-2xl bg-white p-10 text-center text-muted">Carregando opções...</div>
  if (erroCarga) {
    return (
      <section role="alert" className="rounded-2xl bg-white p-8 text-center shadow-card">
        <p className="text-muted">{erroCarga.message}</p>
        <Button variant="secondary" className="mt-5" onClick={() => { colaboradores.reload(); equipamentos.reload() }}>
          Tentar novamente
        </Button>
      </section>
    )
  }

  return (
    <>
      <Link to="/emprestimos" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-primary">
        <ArrowLeft size={17} aria-hidden="true" /> Voltar para empréstimos
      </Link>
      <PageHeader title="Registrar Empréstimo" description="Selecione o colaborador e o equipamento disponível." />
      <form onSubmit={registrar} noValidate className="max-w-3xl rounded-2xl border border-line bg-white p-5 shadow-card sm:p-8">
        <div className="grid gap-5">
          <FormField id="colaboradorId" label="Colaborador" required error={errors.colaboradorId}>
            <select id="colaboradorId" name="colaboradorId" value={form.colaboradorId} onChange={atualizarCampo} className={inputClasses} aria-invalid={Boolean(errors.colaboradorId)} aria-describedby={errors.colaboradorId ? 'colaboradorId-error' : undefined}>
              <option value="">Selecione um colaborador</option>
              {listaColaboradores.map((item) => <option key={item.id} value={item.id}>{item.nome} · {item.email}</option>)}
            </select>
          </FormField>
          <FormField id="equipamentoId" label="Equipamento" required error={errors.equipamentoId}>
            <select id="equipamentoId" name="equipamentoId" value={form.equipamentoId} onChange={atualizarCampo} className={inputClasses} aria-invalid={Boolean(errors.equipamentoId)} aria-describedby={errors.equipamentoId ? 'equipamentoId-error' : undefined}>
              <option value="">Selecione um equipamento disponível</option>
              {listaEquipamentos.map((item) => <option key={item.id} value={item.id}>{item.patrimonio} · {item.nome} ({rotuloTipo(item.tipo)})</option>)}
            </select>
            {listaEquipamentos.length === 0 && <p className="text-sm text-warning-text">Não há equipamentos disponíveis no momento.</p>}
          </FormField>
        </div>
        <div className="mt-6 flex gap-3 rounded-xl border border-primary/15 bg-success-bg/60 p-4 text-sm text-success-text">
          <Info size={19} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p>A data do empréstimo é hoje e a devolução é prevista para 14 dias depois.</p>
        </div>
        <div className="mt-8 flex flex-col-reverse justify-end gap-3 border-t border-line pt-5 sm:flex-row">
          <Button as={Link} to="/emprestimos" variant="secondary">Cancelar</Button>
          <Button type="submit" disabled={salvando || listaEquipamentos.length === 0}>{salvando ? 'Registrando...' : 'Registrar'}</Button>
        </div>
      </form>
    </>
  )
}
