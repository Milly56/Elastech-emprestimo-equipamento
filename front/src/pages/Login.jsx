import { useState } from 'react'
import { Eye, EyeOff, LockKeyhole, Mail, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button.jsx'
import FormField, { inputClasses } from '../components/FormField.jsx'
import Logo from '../components/Logo.jsx'
import { useToast } from '../components/Toast.jsx'

export default function Login() {
  const [mostrarSenha, setMostrarSenha] = useState(false)
  const navigate = useNavigate()
  const toast = useToast()

  function entrar(event) {
    event.preventDefault()
    // TODO JWT: substituir a navegação pelo fluxo real de autenticação.
    toast('Bem-vindo ao EquipGest!')
    navigate('/')
  }

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative flex min-h-[420px] flex-col overflow-hidden bg-forest-950 px-7 py-8 text-white sm:px-12 lg:min-h-screen lg:px-16 lg:py-12">
        <div className="pointer-events-none absolute -left-28 -top-32 h-96 w-96 rounded-full bg-primary/70" />
        <div className="pointer-events-none absolute -bottom-36 -right-20 h-[28rem] w-[28rem] rounded-full bg-primary/60" />
        <div className="pointer-events-none absolute right-[-3rem] top-[28%] h-28 w-28 rotate-12 rounded-[2rem] bg-sun sm:right-[12%] sm:h-36 sm:w-36" />
        <div className="relative z-10"><Logo light /></div>
        <div className="relative z-10 my-auto max-w-xl py-14 lg:py-0">
          <span className="mb-5 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white/85">
            CONTROLE E ORGANIZAÇÃO
          </span>
          <h1 className="max-w-lg text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Gestão de Equipamentos e Empréstimos
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-white/70">
            Acompanhe seus equipamentos, colaboradores e empréstimos em um só lugar.
          </p>
        </div>
        <div className="relative z-10 flex items-center gap-3 text-sm text-white/55">
          <span className="h-2 w-2 rounded-full bg-sun" />
          EquipGest · Gestão descomplicada
        </div>
      </section>

      <section className="flex items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-md">
          <div className="mb-9 lg:hidden"><Logo /></div>
          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-primary">Bem-vindo</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink">Acesse o sistema</h2>
            <p className="mt-2 text-sm text-muted">Entre com seus dados para continuar.</p>
          </div>
          <form className="grid gap-5" onSubmit={entrar}>
            <FormField id="email" label="E-mail" required>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                <input id="email" type="email" autoComplete="email" placeholder="voce@empresa.com" className={`${inputClasses} pl-11`} />
              </div>
            </FormField>
            <FormField id="senha" label="Senha" required>
              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                <input
                  id="senha"
                  type={mostrarSenha ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Sua senha"
                  className={`${inputClasses} pl-11 pr-12`}
                />
                <button
                  type="button"
                  aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
                  onClick={() => setMostrarSenha((mostrar) => !mostrar)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-muted hover:bg-page"
                >
                  {mostrarSenha ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </FormField>
            <div className="-mt-1 flex justify-end">
              <button
                type="button"
                onClick={() => toast('A recuperação de senha estará disponível em breve.', 'info')}
                className="text-sm font-semibold text-primary hover:underline"
              >
                Esqueceu sua senha?
              </button>
            </div>
            <Button type="submit" className="mt-2 w-full">
              Entrar <ArrowRight size={17} aria-hidden="true" />
            </Button>
          </form>
        </div>
      </section>
    </main>
  )
}
