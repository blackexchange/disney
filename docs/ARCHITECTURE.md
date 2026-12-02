# Arquitetura e stack (Hetzner, baixo recurso)

## Recomendação (com cadastro/edição)

**Astro (front estático) + PocketBase (SQLite + admin + API) no Hetzner.**

| Camada | Escolha | Motivo |
|--------|---------|--------|
| UI pública | Astro build → arquivos em `pb_public/` | Leve no celular; print CSS |
| Interação | JS mínimo (fetch API, abrir Nível 2) | Progressive disclosure |
| Dados + CRUD | **PocketBase** + SQLite | Cadastro/edição sem app CMS custom |
| Admin | PocketBase `/_/` | Novos dias, must, hotéis, lembretes |
| Runtime server | 1 processo PocketBase (nginx/Caddy opcional na frente) | Pouca RAM |
| VPS | Hetzner CX22 / CAX11 ou Contabo equivalente | Mais que suficiente |

Detalhe de dados/CRUD: [`DATA-CRUD.md`](DATA-CRUD.md).

### Modo só leitura (sem edição web)

Se ninguém for cadastrar pelo browser: Astro SSG + JSON no git + nginx puro. Mais simples, mas **cada mudança = commit + build + deploy**. Com o pedido de cadastros/edição, o padrão passa a ser PocketBase.

### Por que não outras stacks

| Stack | Veredito |
|-------|----------|
| **Trello** | Pré-viagem ok; ruim no parque + impressão |
| Next.js / Nuxt SSR | Node sempre ligado; mais RAM |
| Nest/Laravel + Postgres | Overkill para roteiro familiar |
| WordPress | Pesado |
| Só JSON no git | Sem CRUD web |
| Docker Compose “full” | Complexidade à toa na v1 |

### “Mais fácil” na outra IDE

1. Subir PocketBase, criar collections (schema em `DATA-MODEL.md` / `DATA-CRUD.md`).
2. Astro consome `PUBLIC_PB_URL`.
3. Admin no celular para editar o dia.

### “Menos recurso” no Hetzner

- Sem Postgres, Redis, JVM, Node daemon.
- Um binário + arquivo SQLite.
- Front é HTML/CSS/JS estático.

## Topologia

```mermaid
flowchart LR
  admin[Admin PocketBase] --> pb[(SQLite pb_data)]
  family[Família mobile] --> front[Astro estático]
  front --> api[PocketBase API]
  api --> pb
  print[Impressão /print] --> front
```

## Estrutura de pastas sugerida

```
/
  content/                 # seed opcional (JSON) → import PocketBase
  src/                     # Astro
  pb_schema/               # export schema PocketBase (versionado)
  deploy/
    nginx.conf
    pocketbase.service     # systemd
  docs/
```

## Segurança

- Admin PocketBase com senha forte; não expor setup aberto.
- Regras: público só leitura do roteiro.
- PNR/docs sensíveis fora das collections públicas.
- Backup: `pb_data/` + offsite.

## Decisão registrada

**Produção com edição = PocketBase + Astro estático.**  
**Sem edição web = Astro SSG + nginx** (alternativa documentada).
