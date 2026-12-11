import { ArrowLeft } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import * as equipamentosApi from '../api/equipamentos.js'
import Button from '../components/Button.jsx'
import FormField, { inputClasses } from '../components/FormField.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useToast } from '../components/Toast.jsx'
import useFetch from '../hooks/useFetch.js'
import rotuloTipo from '../utils/rotuloTipo.js'

const initialForm = { patrimonio: '', nome: '', tipo: '' }
const tipos = ['NOTEBOOK', 'MONITOR', 'MOUSE', 'TECLADO', 'HEADSET', 'OUTRO']

export default function EquipamentoForm() {
  const { id } = useParams()
  const editando = Boolean(id)
  const { data, loading, error: erroBusca } = useFetch(
    editando ? () => equipamentosApi.buscar(id) : null,
    [id],
  )
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [salvando, setSalvando] = useState(false)
  const navigate = useNavigate()
  const toast = useToast()

  useEffect(() => {
    if (data) setForm({ patrimonio: data.patrimonio, nome: data.nome, tipo: data.tipo })
  }, [data])

  function atualizarCampo(event) {
    setForm((atual) => ({ ...atual, [event.target.name]: event.target.value }))
    setErrors((atual) => ({ ...atual, [event.target.name]: '' }))
  }

  function validar() {
    const novosErros = {}
    if (!form.patrimonio.trim()) novosErros.patrimonio = 'O patrimônio é obrigatório.'
    if (!form.nome.trim()) novosErros.nome = 'O nome do equipamento é obrigatório.'
    if (!form.tipo) novosErros.tipo = 'Selecione uma categoria.'
    setErrors(novosErros)
    return Object.keys(novosErros).length === 0
  }

  async function salvar(event) {
    event.preventDefault()
    if (!validar()) return
    setSalvando(true)
    try {
      const entrada = { ...form, patrimonio: form.patrimonio.trim(), nome: form.nome.trim() }
      if (editando) await equipamentosApi.atualizar(id, entrada)
      else await equipamentosApi.cadastrar(entrada)
      toast(editando ? 'Equipamento atualizado com sucesso.' : 'Equipamento cadastrado com sucesso.')
      navigate('/equipamentos')
    } catch (erroSalvar) {
      toast(erroSalvar.message, 'error')
    } finally {
      setSalvando(false)
    }
  }

  if (loading) return <div role="status" className="rounded-2xl bg-white p-10 text-center text-muted">Carregando equipamento...</div>
  if (erroBusca) {
    return (
      <section role="alert" className="rounded-2xl bg-white p-8 text-center shadow-card">
        <p className="text-muted">{erroBusca.message}</p>
        <Button as={Link} to="/equipamentos" variant="secondary" className="mt-5">Voltar</Button>
      </section>
    )
  }

  return (
    <>
      <Link to="/equipamentos" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-primary">
        <ArrowLeft size={17} aria-hidden="true" /> Voltar para equipamentos
      </Link>
      <PageHeader title={editando ? 'Editar Equipamento' : 'Cadastrar Equipamento'} description={editando ? 'Atualize o nome ou a categoria do equipamento.' : 'Adicione um novo item ao patrimônio.'} />
      <form onSubmit={salvar} noValidate className="max-w-3xl rounded-2xl border border-line bg-white p-5 shadow-card sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="patrimonio" label="Patrimônio" required error={errors.patrimonio}>
            <input id="patrimonio" name="patrimonio" value={form.patrimonio} onChange={atualizarCampo} className={inputClasses} disabled={editando} aria-invalid={Boolean(errors.patrimonio)} aria-describedby={errors.patrimonio ? 'patrimonio-error' : undefined} />
          </FormField>
          <FormField id="nome" label="Equipamento" required error={errors.nome}>
            <input id="nome" name="nome" value={form.nome} onChange={atualizarCampo} className={inputClasses} aria-invalid={Boolean(errors.nome)} aria-describedby={errors.nome ? 'nome-error' : undefined} />
          </FormField>
          <FormField id="tipo" label="Categoria" required error={errors.tipo}>
            <select id="tipo" name="tipo" value={form.tipo} onChange={atualizarCampo} className={inputClasses} aria-invalid={Boolean(errors.tipo)} aria-describedby={errors.tipo ? 'tipo-error' : undefined}>
              <option value="">Selecione uma categoria</option>
              {tipos.map((item) => <option key={item} value={item}>{rotuloTipo(item)}</option>)}
            </select>
          </FormField>
        </div>
        <div className="mt-8 flex flex-col-reverse justify-end gap-3 border-t border-line pt-5 sm:flex-row">
          <Button as={Link} to="/equipamentos" variant="secondary">Cancelar</Button>
          <Button type="submit" disabled={salvando}>{salvando ? 'Salvando...' : 'Salvar'}</Button>
        </div>
      </form>
    </>
  )
}
