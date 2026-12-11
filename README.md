# EquipGest

Sistema de gestão de equipamentos, colaboradores e empréstimos. O monorepo contém uma API REST em Spring Boot e uma aplicação web em React.

> **Atenção:** o login do front é apenas demonstrativo; não há autenticação no back-end. O banco atual é H2 em memória, então os dados são apagados quando a API reinicia. Não use dados sensíveis nem considere esta configuração pronta para produção.

## Estrutura

- [`back/`](./back/): API Spring Boot, Java 21, Spring Data JPA e H2.
- [`front/`](./front/): interface React, Vite, Tailwind CSS e React Router.

## Executar localmente

Pré-requisitos: Java 21 e Maven para a API; Node.js e npm para a interface.

### API

Em um terminal:

```bash
cd back
mvn spring-boot:run
```

A API fica em `http://localhost:8080`. A documentação Swagger fica em [http://localhost:8080/swagger-ui/index.html](http://localhost:8080/swagger-ui/index.html). O console do H2 fica em [http://localhost:8080/h2-console](http://localhost:8080/h2-console).

Para executar os testes:

```bash
cd back
mvn test
```

### Front-end

Em outro terminal:

```bash
cd front
npm install
npm run dev
```

Abra `http://localhost:5173`. A URL da API é configurada por `VITE_API_URL`; localmente, use `http://localhost:8080` (veja [`front/.env.example`](./front/.env.example)).

## Deploy da API no Render

O arquivo [`render.yaml`](./render.yaml) configura um Blueprint para criar a API como Web Service Docker usando `back/`, no plano gratuito, e deixa o console do H2 desativado.

1. Envie o repositório ao GitHub e, no Render, escolha **New → Blueprint** e conecte o repositório. O Render encontrará `render.yaml` na raiz e usará o Dockerfile de `back/`.
2. Depois da criação, abra as variáveis de ambiente do serviço e defina `CORS_ORIGEM` com a origem exata do front publicado, por exemplo `https://seu-front.vercel.app`. Essa variável é solicitada no painel e não fica gravada no repositório.
3. Faça o deploy e copie a URL pública gerada pelo Render, por exemplo `https://equipgest-api.onrender.com`.

Se precisar permitir mais de uma origem, separe-as por vírgula e sem barra final, por exemplo: `https://seu-front.vercel.app,http://localhost:5173`. O Render fornece a variável `PORT`; a API já está configurada para usá-la.

O serviço gratuito do Render pode entrar em suspensão e demorar para responder ao primeiro acesso após ficar inativo. Como o banco é H2 em memória, os dados não são persistentes e podem desaparecer ao reiniciar ou publicar uma nova versão.

## Deploy do front-end na Vercel

1. Na Vercel, importe o mesmo repositório do GitHub.
2. Configure **Root Directory** como `front` e selecione o preset **Vite**.
3. Use `npm run build` como **Build Command** e `dist` como **Output Directory**. A instalação padrão pode usar `npm install`.
4. Em **Environment Variables**, adicione:

   | Variável | Valor |
   | --- | --- |
   | `VITE_API_URL` | URL pública do back no Render, por exemplo `https://equipgest-api.onrender.com` |

   Não coloque barra no final da URL. Essa variável é incorporada durante o build: se alterá-la, faça um novo deploy do front.
5. Depois que a Vercel fornecer o domínio do front, confirme que esse domínio está em `CORS_ORIGEM` no Render e publique novamente o back se tiver alterado a variável.

Se usar domínio personalizado no front, inclua também a origem desse domínio em `CORS_ORIGEM`. Origens são comparadas exatamente; `localhost` e `127.0.0.1`, por exemplo, são diferentes.

## Links

- GitHub: [Milly56/Elastech-emprestimo-equipamento](https://github.com/Milly56/Elastech-emprestimo-equipamento)
- Front publicado: *(adicione aqui a URL da Vercel)*
- API publicada: *(adicione aqui a URL do Render)*
