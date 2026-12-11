import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import * as colaboradoresApi from '../api/colaboradores.js'
import Button from '../components/Button.jsx'
import FormField, { inputClasses } from '../components/FormField.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useToast } from '../components/Toast.jsx'

const initialForm = { nome: '', email: '', cep: '', numero: '' }

export default function ColaboradorForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [salvando, setSalvando] = useState(false)
  const navigate = useNavigate()
  const toast = useToast()

  function atualizarCampo(event) {
    setForm((atual) => ({ ...atual, [event.target.name]: event.target.value }))
    setErrors((atual) => ({ ...atual, [event.target.name]: '' }))
  }

  function validar() {
    const novosErros = {}
    if (!form.nome.trim()) novosErros.nome = 'O nome é obrigatório.'
    if (!form.email.trim()) novosErros.email = 'O e-mail é obrigatório.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) novosErros.email = 'Informe um e-mail válido.'
    if (!form.cep.trim()) novosErros.cep = 'O CEP é obrigatório.'
    else if (!/^\d{8}$/.test(form.cep)) novosErros.cep = 'O CEP deve ter exatamente 8 dígitos, sem traço.'
    if (!form.numero.trim()) novosErros.numero = 'O número é obrigatório.'
    setErrors(novosErros)
    return Object.keys(novosErros).length === 0
  }

  async function salvar(event) {
    event.preventDefault()
    if (!validar()) return
    setSalvando(true)
    try {
      await colaboradoresApi.cadastrar({
        nome: form.nome.trim(),
        email: form.email.trim(),
        cep: form.cep,
        numero: form.numero.trim(),
      })
      toast('Colaborador cadastrado com sucesso.')
      navigate('/colaboradores')
    } catch (error) {
      toast(error.message, 'error')
    } finally {
      setSalvando(false)
    }
  }

  return (
    <>
      <Link to="/colaboradores" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-primary">
        <ArrowLeft size={17} aria-hidden="true" /> Voltar para colaboradores
      </Link>
      <PageHeader title="Cadastrar Colaborador" description="Preencha os dados para adicionar uma pessoa." />
      <form onSubmit={salvar} noValidate className="max-w-3xl rounded-2xl border border-line bg-white p-5 shadow-card sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="nome" label="Nome completo" required error={errors.nome}>
            <input id="nome" name="nome" value={form.nome} onChange={atualizarCampo} className={inputClasses} autoComplete="name" aria-invalid={Boolean(errors.nome)} aria-describedby={errors.nome ? 'nome-error' : undefined} />
          </FormField>
          <FormField id="email" label="E-mail" required error={errors.email}>
            <input id="email" name="email" type="email" value={form.email} onChange={atualizarCampo} className={inputClasses} autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />
          </FormField>
          <FormField id="cep" label="CEP" required error={errors.cep} hint="Informe os 8 dígitos, sem traço.">
            <input id="cep" name="cep" inputMode="numeric" maxLength={8} value={form.cep} onChange={atualizarCampo} className={inputClasses} placeholder="00000000" aria-invalid={Boolean(errors.cep)} aria-describedby={errors.cep ? 'cep-error' : 'cep-hint'} />
          </FormField>
          <FormField id="numero" label="Número" required error={errors.numero}>
            <input id="numero" name="numero" value={form.numero} onChange={atualizarCampo} className={inputClasses} autoComplete="address-line2" aria-invalid={Boolean(errors.numero)} aria-describedby={errors.numero ? 'numero-error' : undefined} />
          </FormField>
        </div>
        <div className="mt-8 flex flex-col-reverse justify-end gap-3 border-t border-line pt-5 sm:flex-row">
          <Button as={Link} to="/colaboradores" variant="secondary">Cancelar</Button>
          <Button type="submit" disabled={salvando}>{salvando ? 'Salvando...' : 'Salvar'}</Button>
        </div>
      </form>
    </>
  )
}
