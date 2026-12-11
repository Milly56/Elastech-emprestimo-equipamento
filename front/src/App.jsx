import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { ToastProvider } from './components/Toast.jsx'
import Layout from './components/Layout.jsx'
import ColaboradorForm from './pages/ColaboradorForm.jsx'
import Colaboradores from './pages/Colaboradores.jsx'
import EquipamentoForm from './pages/EquipamentoForm.jsx'
import Equipamentos from './pages/Equipamentos.jsx'
import EmprestimoDetalhe from './pages/EmprestimoDetalhe.jsx'
import EmprestimoForm from './pages/EmprestimoForm.jsx'
import Emprestimos from './pages/Emprestimos.jsx'
import Inicio from './pages/Inicio.jsx'
import Login from './pages/Login.jsx'

function NaoEncontrada() {
  return (
    <div className="rounded-2xl bg-white p-10 text-center shadow-card">
      <h1 className="text-2xl font-bold text-ink">Página não encontrada</h1>
      <Link to="/" className="mt-4 inline-block font-semibold text-primary hover:underline">
        Voltar ao início
      </Link>
    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<Layout />}>
            <Route index element={<Inicio />} />
            <Route path="colaboradores" element={<Colaboradores />} />
            <Route path="colaboradores/novo" element={<ColaboradorForm />} />
            <Route path="equipamentos" element={<Equipamentos />} />
            <Route path="equipamentos/novo" element={<EquipamentoForm />} />
            <Route path="equipamentos/:id/editar" element={<EquipamentoForm />} />
            <Route path="emprestimos" element={<Emprestimos />} />
            <Route path="emprestimos/novo" element={<EmprestimoForm />} />
            <Route path="emprestimos/:id" element={<EmprestimoDetalhe />} />
            <Route path="*" element={<NaoEncontrada />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  )
}
