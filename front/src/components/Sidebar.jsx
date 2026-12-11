import { useState } from 'react'
import { LayoutDashboard, LogOut, Menu, Package, Users, X, ArrowLeftRight } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import Logo from './Logo.jsx'

const links = [
  { to: '/', label: 'Início', icon: LayoutDashboard, end: true },
  { to: '/colaboradores', label: 'Colaboradores', icon: Users },
  { to: '/equipamentos', label: 'Equipamentos', icon: Package },
  { to: '/emprestimos', label: 'Empréstimos', icon: ArrowLeftRight },
]

export default function Sidebar({ open, onClose, onToggle }) {
  const navigate = useNavigate()

  function sair() {
    onClose()
    navigate('/login')
  }

  return (
    <>
      <button
        type="button"
        aria-label="Abrir menu"
        onClick={onToggle}
        className="fixed left-4 top-4 z-40 grid h-11 w-11 place-items-center rounded-xl border border-line bg-white text-forest-950 shadow-card lg:hidden"
      >
        <Menu size={21} aria-hidden="true" />
      </button>
      {open && (
        <button
          type="button"
          aria-label="Fechar menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-forest-950/40 lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-forest-950 px-5 py-7 text-white transition-transform duration-200 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between px-1">
          <Logo light />
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={onClose}
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 lg:hidden"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <p className="mb-5 mt-12 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/45">
          Menu principal
        </p>
        <nav className="grid gap-2" aria-label="Menu principal">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex min-h-12 items-center gap-3 rounded-xl px-4 text-sm font-semibold transition ${isActive ? 'bg-sun text-forest-950 shadow-sm' : 'text-white/75 hover:bg-white/10 hover:text-white'}`
              }
            >
              <Icon size={19} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto border-t border-white/15 pt-5">
          <button
            type="button"
            onClick={sair}
            className="flex min-h-12 w-full items-center gap-3 rounded-xl px-4 text-sm font-semibold text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut size={19} aria-hidden="true" />
            Sair
          </button>
        </div>
      </aside>
    </>
  )
}
