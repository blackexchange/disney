# Critérios de aceite (v1)

## Produto

- [ ] Home mostra “Hoje” (ou primeiro dia se fora do intervalo) + lista de dias.
- [ ] Card Nível 1: 3 blocos + Must ≤3 + logística + energia, legível sem scroll horizontal no mobile 390px.
- [ ] Nível 2 abre a partir de Must/detalhe sem sair do contexto do dia.
- [ ] Página Ops com voos/hotéis/carro/lembretes a partir de `ops.json`.
- [ ] `/print` gera folha-mãe + cartões a partir dos mesmos dados.
- [ ] Conteúdo em pt-BR.

## Técnica

- [ ] `astro build` (em `app/`) gera estáticos.
- [ ] Produção: PocketBase (SQLite) + front estático; admin para CRUD.
- [ ] Alternativa sem edição: nginx só com `dist/`.
- [ ] Nenhum secret no git (`content/private`, `pb_data` ignorados).
- [ ] README com `dev` / `build`; docs/DATA-CRUD.md descreve cadastros.
- [ ] Must ≤ 3 no Nível 1 (validar no seed/API).

## Fora (não bloquear v1)

- [ ] PWA offline completo.
- [ ] Edição web autenticada.
- [ ] Sync de filas em tempo real.
