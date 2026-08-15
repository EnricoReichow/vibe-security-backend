# vibe-security-backend

Backend em Node.js + Express.

## Estrutura

```
src/
  config/       Configurações (variáveis de ambiente, conexão com o banco)
  controllers/  Lógica das rotas
  middlewares/  Middlewares (tratamento de erro, 404, etc.)
  routes/       Definição das rotas
  app.js        Configuração do Express (middlewares globais + rotas)
  server.js     Ponto de entrada, inicia o servidor e fecha o pool do DB no shutdown
```

## Como rodar

```bash
cp .env.example .env
npm install
npm run dev   # com reload automático (nodemon)
npm start     # produção
```

## Banco de dados

Postgres rodando em container Docker (subido separadamente, fora deste repo). As credenciais em
`.env.example` já batem com o `docker-compose.yml` padrão (`admin` / `password` / `mydb`) — ajuste
o `.env` se o seu container usar outros valores.

A conexão é feita via `src/config/db.js` (pool `pg`), configurado a partir de `src/config/env.js`.

## Rotas

- `GET /api/health` — verificação de saúde da API
- `GET /api/health/db` — verifica a conexão com o Postgres
