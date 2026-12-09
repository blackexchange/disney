# Disney — Board de viagem (Flórida)

Board próprio de planejamento de viagem familiar (Miami + Orlando) com **duas camadas**: visão rápida do dia + detalhe sob demanda. Substitui Trello como roteiro no destino; Trello (opcional) fica só para tarefas pré-viagem.

**Site (leitura):** https://blackexchange.github.io/disney/  
Edição do conteúdo: commit no git → Actions → GitHub Pages.

## Status

Spec + scaffold Astro em `app/`. Publicação estática no GitHub Pages (sem VPS).

## Documentos

| Arquivo | Conteúdo |
|---------|----------|
| [docs/SPEC.md](docs/SPEC.md) | Produto, UX, camadas, impressão, escopo |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Stack Hetzner (Astro + PocketBase) |
| [docs/DATA-CRUD.md](docs/DATA-CRUD.md) | Guardar dados + cadastro/edição |
| [docs/DATA-MODEL.md](docs/DATA-MODEL.md) | Modelo / collections |
| [docs/ACCEPTANCE.md](docs/ACCEPTANCE.md) | Critérios de aceite |
| [docs/PRINT.md](docs/PRINT.md) | Folha-mãe + cartões-dia |

## Stack (resumo)

**Astro (front estático) + PocketBase (SQLite + admin CRUD) no Hetzner.**  
Sem Node em produção. Família lê o site; você cadastra/edita no admin PocketBase.

## Dev rápido (front)

```bash
cd app
npm install
npm run dev
```

## Privacidade

Não versionar PNR, bilhetes, cartões ou dados sensíveis. Use placeholders e arquivos locais ignorados (ex.: `content/private/`, `pb_data/`).
