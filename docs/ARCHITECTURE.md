# Arquitetura e stack (oficial)

## Decisão oficial

**Modo estático: Astro SSG + dados em TypeScript/JSON no repo + publish/replace OpenBot site (ou nginx).**

O agente edita arquivos → `npm run build` → `replace_site` / rsync.  
Menos tokens, diff claro, deploy simples.

PocketBase/UI de cadastro **não** é o caminho oficial (só se no futuro precisar editar no destino sem deploy).

| Camada | Escolha |
|--------|---------|
| UI | Astro static, mobile-first |
| Dados | `src/data/*.ts` |
| Host | OpenBot site ou nginx `dist/` |
| Edição | Arquivo + commit + rebuild |

## App

- Home + atalhos
- Dias (lista)
- Dia (Nível 1 + detalhe)
- Ops (voos/hotéis/carro)
- Print
- Top bar: Home + menu
- Bottom nav: Home · Dias · Ops · Print
