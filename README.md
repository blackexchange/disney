# Disney — Board de viagem (Flórida)

Board **estático oficial** — Miami + Orlando, mobile-first.

**Sites**
- OpenBot: https://florida-familia-board-roteiro-familiar-miami-2udstmz456.openbot.site
- GitHub Pages: https://blackexchange.github.io/disney/

## Uso

```bash
cd app
npm install
npm run dev    # local
npm run build  # gera app/dist
```

- **OpenBot:** `ASTRO_BASE=/ npm run build` → `replace_site` com `app/dist`
- **GitHub Pages:** push em `main` (Actions) — `base` padrão `/disney/`

## Editar

1. Alterar `app/src/data/days.ts`, `ops.ts`, `lists.ts`, `trip.ts` ou `weather.ts`
2. `npm run build`
3. Republicar (`replace_site` e/ou push `main`)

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

Ver `docs/SPEC.md`, `docs/ARCHITECTURE.md`, `docs/PRINT.md`, `docs/AI-UPDATE.md`.
