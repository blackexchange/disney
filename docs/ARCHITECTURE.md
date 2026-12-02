# Arquitetura e stack (Hetzner, baixo recurso)

## Recomendação

**Astro (SSG) + conteúdo JSON/Markdown + nginx no Hetzner.**

| Camada | Escolha | Motivo |
|--------|---------|--------|
| UI / páginas | Astro 5.x (output `static`) | Gera HTML; JS só onde precisar; fácil na IDE |
| Estilo | CSS nativo + variáveis; sem Tailwind obrigatório | Menos build noise; print simples |
| Interação leve | JS vanilla ou Alpine (ilha mínima) | Progressive disclosure sem React runtime |
| Dados v1 | `content/*.json` + opcional `.md` | Git = CMS; diffável; sem DB |
| Runtime server | **nginx** (ou Caddy) servindo `dist/` | ~10–40 MB RAM |
| Deploy | `rsync`/`scp` do `dist/` | Sem Docker necessário |
| VPS | Hetzner CX22 / CAX11 ou menor | Mais que suficiente para estático |

### Por que não outras stacks

| Stack | Veredito |
|-------|----------|
| **Trello** | Bom pré-viagem; ruim como roteiro do dia + impressão |
| Next.js / Nuxt SSR | Node sempre ligado; mais RAM/CPU; overkill |
| Nest/Laravel + Postgres | Desnecessário para conteúdo quase estático |
| React SPA puro | SEO/print piores; mais JS no celular |
| WordPress | Pesado e frágil num VPS mínimo |
| PocketBase / SQLite API | Só se v2 precisar de edição web autenticada |
| Docker Compose full | Complexidade e RAM à toa na v1 |

### “Mais fácil” na outra IDE

Astro: TypeScript opcional, pastas claras (`src/pages`, `content/`), preview `astro dev`, um comando `astro build`. Documentação boa. Um dev júnior/sênior sobe em horas, não semanas.

### “Menos recurso” no Hetzner

- **Build** no PC/CI; VPS **não** compila.
- Processo em produção: só nginx.
- Sem JVM, sem Node daemon, sem Redis.
- Opcional: Cloudflare/tunnel na frente; ainda assim origem pode ser micro-VPS.

Estimativa ordem de grandeza (não benchmark medido aqui): estático nginx idle ≪ 100 MB; Node SSR costuma ir a centenas de MB.

## Topologia

```mermaid
flowchart LR
  author[Autor na IDE] --> content[content JSON/MD]
  content --> build[astro build]
  build --> dist[dist/]
  dist -->|rsync| vps[Hetzner nginx]
  family[Família mobile/print] --> vps
```

## Estrutura de pastas sugerida

```
/
  content/
    trip.json          # meta da viagem
    days/
      2027-01-25.json
    ops.json           # voos/hotéis sem secrets
  public/
    print.css          # se separado
  src/
    pages/
      index.astro
      day/[date].astro
      ops.astro
      print.astro
    components/
      DayCard.astro
      TimeBlock.astro
      MustList.astro
      DetailPanel.astro
    layouts/
      Base.astro
  deploy/
    nginx.conf
    rsync.example.sh
  docs/                # esta especificação
```

## Segurança e privacidade

- `.gitignore`: `.env`, `content/private/**`
- Ops públicos: nomes de hotel/voo ok; **não** versionar PNR, cartão, passaporte, e-mail completo se o site for compartilhado.
- Se precisar de dados sensíveis no celular: PDF local ou basic auth no nginx (htpasswd) — documentar em deploy.

## Evolução (v1.1+)

1. PWA cache (Workbox mínimo).
2. `?date=` + “Hoje” automático.
3. Se edição no browser for obrigatória: **PocketBase** (binário único) atrás de auth — ainda leve no Hetzner; Astro continua SSG ou passa a buscar JSON na build.

## Decisão registrada

**v1 = Astro static + nginx.**  
Qualquer backend só entra com requisito explícito de edição online multi-device.
