# Dados, cadastros e edição

## Decisão

Com **novos cadastros e edição** no browser (não só editar JSON no git):

**PocketBase (binário único) + SQLite no disco do Hetzner + front Astro estático** que lê a API.

| Papel | Onde |
|-------|------|
| Guardar dados | Arquivo SQLite gerenciado pelo PocketBase (`pb_data/`) |
| Criar / editar / apagar | Admin UI PocketBase (`/_/`) ou app autenticado chamando REST |
| Ler no celular (família) | Site Astro em `pb_public/` (ou nginx na frente) → `GET /api/...` |
| Backup | Copiar pasta `pb_data/` (e opcional export JSON) |

Um processo no VPS: **PocketBase**. Sem Postgres, sem Node em produção.

## Por que PocketBase

- Leve (dezenas de MB de RAM típico).
- Admin pronto (coleções = dias, must, hotéis, voos…).
- Auth, regras de acesso, arquivos (mapas/PDF) inclusos.
- REST/Realtime se precisar depois.
- Encaixa no Hetzner/Contabo barato.

## Modelo de coleções (espelha `DATA-MODEL.md`)

| Collection | Uso |
|------------|-----|
| `trip` | 1 registro meta |
| `days` | um por data (`date` unique) |
| `blocks` | manhã/tarde/noite (`day` relation) |
| `items` | must/optional (`day`, `block`, `kind`) |
| `details` | fichas Nível 2 |
| `hotels` | hospedagem |
| `flights` / `flight_legs` | ops |
| `reminders` | lembretes (mala 72h etc.) |

Regras sugeridas:

- **Público**: só `list`/`view` em coleções de roteiro (sem campos privados).
- **Admin** (você): CRUD total via login PocketBase.
- Campos sensíveis (PNR): collection `private_ops` **sem** list público, ou omitir do site.

## Fluxos

### Cadastro de um dia novo

1. Login no admin PocketBase.
2. Criar `days` (date, title, place…).
3. Criar `blocks` + `items` (must ≤ 3).
4. Família atualiza a página — dados novos via API (sem rebuild).

### Edição no destino

- Corrigir horário/Must no admin (celular ok).
- Front busca de novo (cache curto ou pull-to-refresh).

### Modo offline / impressão

- `/print` no front gera PDF a partir do estado atual da API **ou** snapshot JSON exportado antes da viagem.
- Backup pré-viagem: export collections → JSON no git (opcional).

## Alternativas rejeitadas (para este projeto)

| Opção | Motivo de não usar como padrão |
|-------|--------------------------------|
| Só JSON no git | Sem cadastro/edição web; precisa rebuild/deploy a cada mudança |
| Node + Postgres | Mais RAM/ops no VPS |
| Firebase/Supabase cloud | Custo/conta extra; ok se preferir SaaS depois |
| Editar só no Trello | Não é a UI do dia no parque |

## Dev local

1. Baixar PocketBase → `./pocketbase serve`.
2. Criar collections (ou importar `pb_schema.json` quando existir na implementação).
3. `npm run dev` no Astro apontando `PUBLIC_PB_URL=http://127.0.0.1:8090`.
4. Seed opcional: script que lê `content/*.json` e posta na API.

## Produção Hetzner

```
[Internet] → nginx :443 → PocketBase :8090
                              ├─ /_/     admin
                              ├─ /api/   dados
                              └─ /       front estático (pb_public)
```

HTTPS: Caddy na frente **ou** nginx + Let's Encrypt.  
Firewall: só 80/443 públicos.
