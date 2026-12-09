# Guia para IAs — atualizar o Board Flórida Família

## Onde está o projeto

- **GitHub (fonte):** https://github.com/blackexchange/disney
- **Pasta canônica:** `D:\Projetos\IA\disney`
- **Cópia OpenBot Shared (para `replace_site`):** `C:\Users\rodne\OpenBot\Shared\florida-family-trip-board` — manter sincronizada com `disney`
- **App Astro:** `app/`
- **Fonte da verdade:** arquivos TypeScript estáticos em `app/src/data/` (não há CMS/admin no fluxo do agente)

## Publicação oficial (único site da família)

- **URL:** https://florida-familia-board-roteiro-familiar-miami-2udstmz456.openbot.site
- **siteId:** `5298607e-e5ee-4827-8730-ea299f4156e6`
- **Build:** `cd app && npm run build` (base padrão `/`)
- **Deploy:** OpenBot `replace_site` com `sourcePath` = `app/dist` e o `siteId` acima

**Não** tratar GitHub Pages como destino oficial. Se existir espelho em `blackexchange.github.io/disney`, é opcional (`ASTRO_BASE=/disney/ npm run build`).

## Arquivos que se edita (conteúdo)

| Arquivo | O quê mudar |
|---------|-------------|
| `app/src/data/days.ts` | Cada dia do roteiro: blocos, must/optional, logística, energia, chuva |
| `app/src/data/ops.ts` | Voos, **salas VIP PTY**, hotéis, carro, lembretes |
| `app/src/data/lists.ts` | Compras, locais, links úteis |
| `app/src/data/trip.ts` | Título, datas, viajantes, ingressos |
| `app/src/data/weather.ts` | Clima tipico NOAA (ícones + máx/mín) por dia/cidade |

UI/páginas só se a estrutura mudar: `app/src/pages/*.astro`, `app/src/components/*`.

## Fluxo oficial de publicação

1. Editar o(s) arquivo(s) em `D:\Projetos\IA\disney\app\src\data\` (ou Shared espelhado)
2. `cd app && npm run build`
3. OpenBot: `replace_site` (`siteId` acima, `sourcePath` = `app/dist`)
4. Commit + push em `main` no repo `blackexchange/disney` (histórico/git; **não** é o host do site da família)
5. Conferir a URL OpenBot no ar

**Não** usar PocketBase/API para o agente editar no dia a dia — estático é o modo oficial (menos tokens, diff claro).

## Regras de conteúdo

- Idioma da UI e dos textos: **português (BR)**
- Progressive disclosure: card do dia = próximo passo; detalhe em must/optional/ops
- Voos oficiais atuais (não inventar):
  - **Ida 19/01/2027** ASF0EZ: CM753 SSA 01:30 → PTY 06:26 + CM485 PTY 12:33 → MIA 15:39 · escala **6h07**
  - **Volta 05–06/02/2027** A4UBE5: CM239 MCO 10:52 → PTY 14:22 + CM752 PTY 15:34 → SSA 00:30+1 · escala **1h12**
- Pax: Rodney, Lucileide, Dominique (8)
- Hotéis: Collins (19–23/01) · Magic Moments (23–30/01) · Endless Summer Surfside (30/01–05/02)
- Salas VIP PTY (Ops): Copa Club T2 · The Lounge T2 · Sem VIP
- Clima nos cards = média tipica NOAA, **não** forecast ao vivo de 2027

## O que não fazer

- Não criar segundo “roteiro” paralelo (Trello ≠ fonte do board)
- Não inventar horários de voo — cruzar My Trips Copa / bilhete
- Não republicar sem `npm run build` depois de mudar `data/`
- Não apagar `docs/` de especificação sem pedido
- Não apontar a família para github.io — site oficial é o OpenBot

## Checklist rápido pós-edição

- [ ] Dados coerentes entre `days.ts` e `ops.ts` (mesmo voo/escala)
- [ ] Links em `lists.ts` se houver URL nova
- [ ] `npm run build` ok (base `/`)
- [ ] `replace_site` ok e URL OpenBot abre
- [ ] Dia afetado conferido em `/day/?d=YYYY-MM-DD` e Ops se for voo/VIP
