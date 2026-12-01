# API · Agendamento de Serviços

Agenda on-line para um negócio de serviços (barbearia, salão, pet shop, clínica): clientes marcam horário com um profissional, que confirma e conclui o atendimento.

Projeto final do Curso Técnico em Desenvolvimento de Sistemas · SENAI.

**API publicada:** https://servicehub-55su.onrender.com

## Tecnologias

Node.js 24 · Express 5 · PostgreSQL (Neon) · Prisma 7 · bcryptjs · JSON Web Token · Render

## Banco de dados

| Tabela | Campos |
|---|---|
| usuarios | id, nome, email (único), senhaHash, criadoEm |
| categorias | id, nome (único) |
| servicos | id, nome, duracaoMin, preco, status, categoriaId, criadoEm |

Cada item de `categorias` tem vários `servicos` (relacionamento 1:N pela chave estrangeira `categoriaId`).

## Rotas

| Método | Rota | Login | Status |
|---|---|---|---|
| POST | /api/auth/cadastro | não | 201, 400, 409 |
| POST | /api/auth/login | não | 200, 400, 401 |
| GET | /api/auth/me | sim | 200, 401 |
| GET | /api/categorias | não | 200 |
| GET | /api/categorias/:id | não | 200 |
| POST | /api/categorias | sim | 201, 400, 401, 409 |
| PUT | /api/categorias/:id | sim | 201, 400, 401, 409 |
| DELETE | /api/categorias/:id | sim | 204, 400, 401, 404 |
| GET | /api/servicos | não | 200 |
| GET | /api/servicos/:id | não | 200, 400, 404 |
| POST | /api/servicos | sim | 201, 400, 401 |
| PUT | /api/servicos/:id | sim | 200, 400, 401, 404 |
| DELETE | /api/servicos/:id | sim | 204, 400, 401, 404 |

| GET | /api/usuarios | sim | 200 |
| GET | /api/usuarios/:id | sim | 200, 400, 404 |
| POST | /api/usuarios | sim | 201, 400, 401 |
| PUT | /api/usuarios/:id | sim | 200, 400, 401, 404 |
| DELETE | /api/usuarios/:id | sim | 204, 400, 401, 404 |

Rotas com login exigem o cabeçalho `Authorization: Bearer <token>`, com o token devolvido pelo login.

Exemplo de cadastro (`POST /api/servicos`):

```json
{
  "nome": "Sobrancelha",
  "duracaoMin": 15,
  "preco": 20.0,
  "categoriaId": 1
}
```

## Formato dos erros

Todo erro responde `{ "erro": "mensagem" }`. Erros de dados (400) trazem também `"detalhes": [ ... ]`.
400 dados inválidos · 401 sem login ou token inválido · 404 não encontrado · 409 valor repetido.

## Como rodar no computador ou no codespace

```bash
npm install
cp .env.example .env        # preencha DATABASE_URL e JWT_SECRET
npx prisma generate
npx prisma migrate dev
npm run seed
npm run dev
```

## Testes

Coleção do Postman em `postman/`: importe, troque `baseUrl` e rode a coleção inteira (o login guarda o token sozinho).