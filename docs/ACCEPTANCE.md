# Critérios de aceite (v1)

## Produto

- [ ] Home mostra “Hoje” (ou primeiro dia se fora do intervalo) + lista de dias.
- [ ] Card Nível 1: 3 blocos + Must ≤3 + logística + energia, legível sem scroll horizontal no mobile 390px.
- [ ] Nível 2 abre a partir de Must/detalhe sem sair do contexto do dia.
- [ ] Página Ops com voos/hotéis/carro/lembretes a partir de `ops.json`.
- [ ] `/print` gera folha-mãe + cartões a partir dos mesmos dados.
- [ ] Conteúdo em pt-BR.

## Técnica

- [ ] `astro build` gera só estáticos em `dist/`.
- [ ] Nginx (ou Caddy) serve `dist/` sem Node.
- [ ] Nenhum secret no git (`content/private` ignorado se existir).
- [ ] README com `dev`, `build`, exemplo de deploy rsync.
- [ ] Schema dos JSON documentado e validado no build (erro claro se Must &gt; 3).

## Fora (não bloquear v1)

- [ ] PWA offline completo.
- [ ] Edição web autenticada.
- [ ] Sync de filas em tempo real.
