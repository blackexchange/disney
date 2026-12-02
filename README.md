# Florida Family Trip Board

Board próprio de planejamento de viagem familiar (Miami + Orlando) com **duas camadas**: visão rápida do dia + detalhe sob demanda. Substitui Trello como roteiro no destino; Trello (opcional) fica só para tarefas pré-viagem.

## Status

Especificação aberta no PR de documentação. Implementação a ser feita em outra IDE a partir de `docs/`.

## Documentos

| Arquivo | Conteúdo |
|---------|----------|
| [docs/SPEC.md](docs/SPEC.md) | Produto, UX, camadas, impressão, escopo |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Stack recomendada (Hetzner leve) e alternativas |
| [docs/DATA-MODEL.md](docs/DATA-MODEL.md) | Modelo de dados JSON |
| [docs/ACCEPTANCE.md](docs/ACCEPTANCE.md) | Critérios de aceite |
| [docs/PRINT.md](docs/PRINT.md) | Folha-mãe + cartões-dia |

## Stack (resumo)

**Astro (SSG estático) + conteúdo JSON/Markdown + nginx no Hetzner.**  
Sem Node em runtime. Build gera `dist/`; o VPS só serve arquivos. Detalhes e porquês em `docs/ARCHITECTURE.md`.

## Privacidade

Não versionar PNR, bilhetes, cartões ou dados sensíveis. Use placeholders e arquivos locais ignorados (ex.: `content/private/`).
