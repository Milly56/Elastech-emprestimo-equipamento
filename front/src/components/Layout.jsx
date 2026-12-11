import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'

export default function Layout() {
  const [menuAberto, setMenuAberto] = useState(false)

  return (
    <div className="min-h-screen bg-page">
      <Sidebar
        open={menuAberto}
        onToggle={() => setMenuAberto((aberto) => !aberto)}
        onClose={() => setMenuAberto(false)}
      />
      <main className="min-h-screen px-5 pb-10 pt-20 sm:px-8 lg:ml-64 lg:px-10 lg:py-9">
        <div className="mx-auto w-full max-w-7xl">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
