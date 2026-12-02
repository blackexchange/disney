# SPEC — Board de Viagem Familiar Flórida

## 1. Problema

Planejar e **usar** no destino um roteiro família (criança ~8 anos) Miami + Orlando exige:

- ver o dia em ≤10 s (próximo passo);
- acessar detalhe (fila virtual, voucher, mapa, custo) sem poluir a visão principal;
- ter versão **impressa** (folha-mãe + cartão por dia) alinhada à mesma fonte de verdade;
- evitar Kanban genérico (Trello) como UI do dia no parque.

Princípios de UX (carga cognitiva / progressive disclosure):

1. **Nível 1** — decisão rápida (sem scroll no mobile).
2. **Nível 2** — ficha profunda sob demanda.
3. Separar **experiência** (atrações) de **ops** (voos, PNR, seguro, bagagem).

## 2. Objetivos

| ID | Objetivo | Métrica |
|----|----------|---------|
| O1 | Decidir o próximo bloco do dia em &lt;10 s | Card do dia cabe em 1 viewport mobile |
| O2 | Detalhe em 1 toque | Must → ficha sem mudar de “app mental” |
| O3 | Impressão útil no parque | 1 cartão/dia A6 + 1 folha-mãe A4 |
| O4 | Uma fonte de verdade | Online e PDF saem do mesmo conteúdo |
| O5 | Deploy barato/leve | VPS Hetzner serve só estático (&lt;100 MB RAM) |

## 3. Não-objetivos (v1)

- Editor colaborativo multiplayer tipo Notion.
- Substituir apps oficiais (My Disney Experience, Universal).
- Booking engine, pagamento, login OAuth.
- Backend com banco em produção na v1.
- Clonar Trello.

## 4. Personas

- **Organizador (adulto)**: edita conteúdo offline/na IDE; publica build.
- **Família no destino**: só consome (mobile + papel).
- **Criança**: não é usuária do board; o cartão impresso guia o ritmo.

## 5. Informação de contexto (exemplo de domínio)

Viagem referência (preencher/ajustar nos dados, sem secrets no git):

- Pax: 2 adultos + 1 criança (~8).
- Ida ~19/01/2027 SSA→MIA; volta ~05/02/2027 MCO→SSA (via PTY).
- Hotéis tipicamente: Miami → Orlando Magic Moments → Universal Endless Summer.
- Parques alinhados (exemplo): Disney MK / HS / AK; Universal P2P + Epic.
- Carro: retirada MIA (Alamo ou equivalente).

Usar IDs estáveis (`day-2027-01-25`), não hardcode de PNR no repositório público.

## 6. Arquitetura de informação

### 6.1 Folha-mãe (Ops)

- Calendário da viagem (blocos por cidade/hotel).
- Voos (horários locais, conexões) — sem localizadores sensíveis no front público, ou atrás de flag `private`.
- Hotéis (nome, check-in/out, endereço).
- Contatos úteis / emergência.
- Links: seguro, bagagem volta (lembrete WCI 72h), carro.

### 6.2 Card do dia (Nível 1)

Ordem fixa:

1. **Faixa-hora** (manhã / tarde / noite) — só âncoras.
2. **Must** (máx. 3) vs **Se der**.
3. **Logística** (transporte, ticket, fila, reserva) — 1–3 linhas.
4. **Energia** (comida, banheiro, pausa, volta hotel) — curto.
5. **Custo do dia** (USD estimado, opcional).
6. Link/QR para Nível 2 e anexos — não no corpo principal.

Cores de status (apenas estas):

- verde = ok / flexível  
- amarelo = horário rígido  
- vermelho = conexão / voo / cutoff  

### 6.3 Ficha (Nível 2)

Por item Must/Se der ou por dia:

- notas, ordem sugerida de atrações;
- Genie+/Lightning Lane / Express (texto, não sync live);
- mapa/URL;
- voucher path ou URL;
- plano B chuva;
- restrições altura/idade se relevante.

### 6.4 Pré-viagem (opcional, fora do board)

Checklist Kanban pode ficar no Trello. O board próprio **não** precisa replicar To do / Doing / Done.

## 7. Fluxos

### 7.1 Consumo no destino (mobile)

1. Abre `/` → “Hoje” destacado (data do device ou query `?date=`).
2. Vê Nível 1 do dia.
3. Toca Must → Nível 2.
4. Offline: service worker cacheia `dist` + JSON (PWA leve) **ou** PDF/cartões salvos — PWA é nice-to-have v1.1.

### 7.2 Impressão

1. Rota `/print` ou build de PDF a partir dos mesmos JSON.
2. Folha-mãe A4 + N cartões A6 (ver `PRINT.md`).

### 7.3 Edição (autor)

1. Edita Markdown/JSON em `content/`.
2. `npm run build`.
3. Deploy de `dist/` no Hetzner (rsync/scp).

## 8. Requisitos funcionais

| ID | Requisito |
|----|-----------|
| F1 | Lista de dias ordenada por data |
| F2 | Página/seção “Hoje” |
| F3 | Card Nível 1 com 3 blocos temporais |
| F4 | Máx. 3 Must visíveis no Nível 1 |
| F5 | Nível 2 acessível por item ou por dia |
| F6 | Página Ops (folha-mãe digital) |
| F7 | CSS `@media print` para folha-mãe e cartões |
| F8 | Conteúdo em PT-BR |
| F9 | Sem secrets no repositório |
| F10 | Build estático único artefato `dist/` |

## 9. Requisitos não funcionais

| ID | Requisito |
|----|-----------|
| N1 | Lighthouse mobile Performance ≥ 90 no build estático |
| N2 | First Contentful Paint útil em 3G lento |
| N3 | Servidor produção: só web server de arquivos (nginx/Caddy) |
| N4 | RAM idle do serviço web &lt; 64 MB |
| N5 | Sem DB obrigatório na v1 |
| N6 | Funciona em Safari iOS e Chrome Android |

## 10. Wireframe textual

```
[ Hoje | Calendário | Ops | Imprimir ]

┌─ 25/01 · Magic Kingdom ─────────────┐
│ Manhã  08:30 hotel → MK             │
│        Must: 7 Dwarfs, Space Space   │
│ Tarde  Must: Haunted / Fantasyland  │
│ Noite  fireworks? Se der            │
│ Logística: parking / LL notes…      │
│ Energia: snack 11h · volta 20h      │
│ [Detalhes] [Mapa]                   │
└─────────────────────────────────────┘
```

## 11. Entregáveis da implementação (outra IDE)

1. App Astro conforme `ARCHITECTURE.md`.
2. Schema + exemplos em `DATA-MODEL.md`.
3. Páginas: home, dia, ops, print.
4. Deploy script exemplo (`deploy/nginx.conf`, `deploy/rsync.sh`).
5. README de build/run.

## 12. Fora de escopo explícito

Login, sync multi-device com edição online, notificações push, scraping de filas em tempo real, app store nativo.
