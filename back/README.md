# API do EquipGest

API REST de empréstimo de equipamentos, desenvolvida com Java 21, Spring Boot 4, Spring Data JPA e H2 em memória.

## Como rodar

Pré-requisitos: Java 21 e Maven.

```bash
mvn spring-boot:run
```

A API ficará disponível em `http://localhost:8080`. O banco H2 é recriado em memória a cada inicialização. O console está em `http://localhost:8080/h2-console`, com JDBC URL `jdbc:h2:mem:emprestimos`, usuário `sa` e senha em branco. Para desativá-lo, defina `SPRING_H2_CONSOLE_ENABLED=false`.

Para executar os testes:

```bash
mvn test
```

Para construir e rodar com Docker, execute a partir da raiz do monorepo:

```bash
docker build -t equipgest-api ./back
docker run --rm -p 8080:8080 equipgest-api
```

## Rotas

| Método | Rota | Descrição |
|---|---|---|
| GET | `/equipamentos?tipo={tipo}&disponivel={true\|false}` | Lista e filtra equipamentos |
| GET | `/equipamentos/{id}` | Busca um equipamento |
| POST | `/equipamentos` | Cadastra um equipamento |
| PUT | `/equipamentos/{id}` | Atualiza nome e tipo |
| DELETE | `/equipamentos/{id}` | Remove equipamento sem empréstimos |
| GET | `/colaboradores` | Lista colaboradores |
| GET | `/colaboradores/{id}` | Busca um colaborador |
| POST | `/colaboradores` | Cadastra um colaborador |
| GET | `/colaboradores/{id}/emprestimos` | Lista empréstimos do colaborador |
| POST | `/emprestimos` | Realiza um empréstimo |
| GET | `/emprestimos?atrasados=true` | Lista empréstimos (opcionalmente, somente atrasados) |
| GET | `/emprestimos/{id}` | Busca um empréstimo |
| PUT | `/emprestimos/{id}/devolucao` | Registra a devolução |

A documentação interativa do Swagger UI fica em `/swagger-ui/index.html`.

## Exemplos de requisição

```json
{
  "patrimonio": "NB-001",
  "nome": "Notebook Dell",
  "tipo": "NOTEBOOK"
}
```

```json
{
  "nome": "Ana",
  "email": "ana@empresa.com",
  "cep": "01310100",
  "numero": "10"
}
```

```json
{
  "equipamentoId": 1,
  "colaboradorId": 1
}
```

## Bônus implementados

- Documentação OpenAPI com Swagger UI.
- Validação dos dados de entrada e mensagens em português.
- Tratamento consistente de erros no formato `{ "message": "..." }`.
- Relacionamentos JPA `@ManyToOne` entre empréstimo, equipamento e colaborador.
- Regras para disponibilidade, prazo de 14 dias, atraso e empréstimos em aberto.

## Publicação

Link do Render: **(adicionar URL da publicação)**
