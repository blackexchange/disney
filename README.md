# Disney — Board de viagem (Flórida)

Board **estático oficial** — Miami + Orlando, mobile-first.

**Site da família (OpenBot):**  
https://florida-familia-board-roteiro-familiar-miami-2udstmz456.openbot.site

Repo GitHub `blackexchange/disney` = código + histórico. Publicação do site = `replace_site` no OpenBot.

## Uso

```bash
cd app
npm install
npm run dev    # local
npm run build  # gera app/dist (base /)
```

1. Alterar `app/src/data/*.ts`
2. `npm run build`
3. OpenBot `replace_site` → `app/dist` (`siteId` `5298607e-e5ee-4827-8730-ea299f4156e6`)
4. Commit/push em `main` (backup no git)

**IAs:** seguir [`docs/AI-UPDATE.md`](docs/AI-UPDATE.md).

## Rotas

| Rota | Função |
|------|--------|
| `/` | Home + dia foco + atalhos |
| `/dias/` | Calendário |
| `/day/?d=YYYY-MM-DD` | Card do dia |
| `/listas/` | Compras, locais, links |
| `/ops/` | Voos, VIP, hotéis, carro |
| `/print/` | Folha-mãe + cartões |

## Docs

Ver pasta `docs/` (SPEC, ARCHITECTURE, AI-UPDATE, etc.).
