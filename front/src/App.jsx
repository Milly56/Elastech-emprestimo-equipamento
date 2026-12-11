function App() {
  return (
    <main className="page">
      <section className="welcome-card" aria-labelledby="page-title">
        <span className="eyebrow">Gestão simples, tudo em um só lugar</span>
        <h1 id="page-title">EquipGest</h1>
        <p>
          Sistema de gestão de equipamentos e empréstimos. A API está
          disponível para consulta no Swagger.
        </p>
        <a href="http://localhost:8080/swagger-ui/index.html">
          Explorar a API
        </a>
      </section>
    </main>
  )
}

export default App
