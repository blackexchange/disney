# Florida Family Trip Board

Board **estático oficial** — Miami + Orlando, mobile-first.

## Uso

```bash
cd app
npm install
npm run dev    # local
npm run build  # gera app/dist
```

Publicação OpenBot: build → `replace_site` com `app/dist` (site já publicado).

## Editar

1. Alterar `app/src/data/days.ts`, `ops.ts`, `lists.ts`, `trip.ts` ou `weather.ts`
2. `npm run build`
3. Republicar `dist`

**IAs:** seguir `docs/AI-UPDATE.md` (caminho dos arquivos + publish).

## Rotas

| Rota | Função |
|------|--------|
| `/` | Home + dia foco + atalhos |
| `/dias/` | Calendário |
| `/day/YYYY-MM-DD/` | Card do dia |
| `/ops/` | Voos, hotéis, carro |
| `/print/` | Folha-mãe + cartões |

## Docs

Ver `docs/SPEC.md`, `docs/ARCHITECTURE.md`, `docs/PRINT.md`.
