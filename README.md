# Disney — Board de viagem (Flórida)

Board **estático** — Miami + Orlando, mobile-first.

**Site:** https://blackexchange.github.io/disney/

## Uso

```bash
cd app
npm install
npm run dev
npm run build   # base /disney/
```

1. Alterar `app/src/data/*.ts`
2. Commit + push em `main` → Actions publica o Pages

**IAs:** [`docs/AI-UPDATE.md`](docs/AI-UPDATE.md).

## Rotas

| Rota | Função |
|------|--------|
| `/disney/` | Home + dia foco |
| `/disney/dias/` | Calendário |
| `/disney/day/?d=YYYY-MM-DD` | Card do dia |
| `/disney/listas/` | Compras, locais, links |
| `/disney/ops/` | Voos, VIP, hotéis, carro |
| `/disney/print/` | Folha-mãe + cartões |
