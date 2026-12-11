# EquipGest

EquipGest é um sistema para gestão de equipamentos e empréstimos, composto por uma API REST em Spring Boot e uma aplicação web em React.

## Estrutura

- `back/`: API Spring Boot, persistência com Spring Data JPA e banco H2.
- `front/`: aplicação React, empacotada pelo Vite.

## Como rodar o back

Pré-requisitos: Java 21 e Maven.

```bash
cd back
mvn spring-boot:run
```

A API ficará disponível em `http://localhost:8080`. O Swagger UI fica em [http://localhost:8080/swagger-ui/index.html](http://localhost:8080/swagger-ui/index.html).

Para executar os testes do back:

```bash
cd back
mvn test
```

Para construir a imagem Docker, use a pasta `back/` como contexto:

```bash
docker build -t equipgest-api ./back
```

## Como rodar o front

Pré-requisito: Node.js e npm.

```bash
cd front
npm install
npm run dev
```

O Vite disponibiliza o front em `http://localhost:5173`.

Para gerar a versão de produção:

```bash
cd front
npm install
npm run build
```

## Deploy

- GitHub: (adicionar link do repositório)
- Render: (adicionar link do deploy)
