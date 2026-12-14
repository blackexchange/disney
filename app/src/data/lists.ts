export type ListItem = {
  id: string;
  title: string;
  note?: string;
  where?: string;
  url?: string;
  priority?: "must" | "nice";
  done?: boolean;
};

export type LinkItem = {
  id: string;
  title: string;
  url: string;
  group: string;
  note?: string;
};

/** Compras / packing — editar aqui (estático). */
export const shopping: { group: string; items: ListItem[] }[] = [
  {
    group: "Antes de viajar (BR)",
    items: [
      { id: "s1", title: "Documentos (passaportes)", priority: "must" },
      { id: "s2", title: "Cartões + dólar emergência", priority: "must" },
      { id: "s3", title: "Adaptador tomada EUA", priority: "must" },
      { id: "s4", title: "Remédios / protetor / remédio enjoo", priority: "must" },
      { id: "s5", title: "Roupa parque + casaco leve (noite fria Orlando)", priority: "must" },
      { id: "s6", title: "Power bank + fones", priority: "nice" },
    ],
  },
  {
    group: "Compras EUA (exemplo)",
    items: [
      {
        id: "s7",
        title: "Lista outlet (sapatos / kids / eletrônicos)",
        where: "Orlando Premium Outlets / International",
        priority: "nice",
        note: "1 saída longa no máx. em dia de folga",
      },
      {
        id: "s8",
        title: "Encomendas / pacotes (ex. AirPods, perfume)",
        where: "Serviço tipo 5-STAR (avaliar contrato)",
        priority: "nice",
        note: "Cobrança por caixa+peso; prazo ~30 dias armazenagem",
      },
      {
        id: "s9",
        title: "Snacks / água no hotel (Walmart / Target)",
        priority: "must",
      },
    ],
  },
  {
    group: "Lojas para visitar",
    items: [
      {
        id: "loja1",
        title: "Final Score by Foot Locker (liquidação)",
        where: "8215 Vineland Ave, Orlando (ao lado do Vineland Premium Outlets)",
        priority: "nice",
        note: "Compre 1, leve o 2º com 75% off (estilos selecionados) · Rodney viu Hoka a US$84 lá · 2 pares = média ~US$52,50/par",
      },
    ],
  },
  {
    group: "Tênis (lista de desejo — eBay)",
    items: [
      {
        id: "t1",
        title: "Hoka Bondi 9 — Rodney, US 13 (Varsity Navy/White)",
        where: "3JIGshoes · eBay",
        priority: "must",
        note: "US$165,31 total · no carrinho eBay (conta Lucileide) · pé 30,2 cm = 13.5 na tabela Hoka; 13 fica justo",
      },
      {
        id: "t2",
        title: "Hoka Bondi 9 — US 12.5 (Gray/Black)",
        where: "NogutiBoutique · eBay",
        priority: "nice",
        note: "US$113,92 total · no carrinho eBay · 12.5 = pé 29,4 cm; menor que o 13",
      },
      {
        id: "t3",
        title: "New Balance 9060 — Lucileide, US men's 5 / women's 6.5",
        where: "eBay",
        priority: "must",
        note: "Pé 23 cm · opções: Clearance Clan US$82,52 (confirmar código IV9060BK com o vendedor) · LuckyLuieLaces Great Plains US$85,12 · Akshoes US$94,94 · Templar US$104,19",
        url: "https://www.ebay.com/itm/147333942545",
      },
      {
        id: "t4",
        title: "Brooks Ghost Max 3 — Rodney, US 14",
        where: "KixRX · eBay",
        priority: "nice",
        note: "US$169,99 total · Brooks não tem 13.5; 14 é o certo p/ pé 30,2 cm",
        url: "https://www.ebay.com/itm/307322203736",
      },
      {
        id: "t5",
        title: "Brooks Ghost Max 3 — Rodney, US 13",
        where: "Sole Purpose Supply · eBay",
        priority: "nice",
        note: "US$139,95 total · 13 = pé 29,2 cm; fica justo",
        url: "https://www.ebay.com/itm/127836739729",
      },
    ],
  },
  {
    group: "Volta",
    items: [
      {
        id: "s10",
        title: "Pré-pagar mala Copa (Basic)",
        priority: "must",
        note: "Compra abre 02/02 12:52 (Bahia) · R$398,53/pax · 23 kg",
        url: "https://www.copaair.com/",
      },
      { id: "s11", title: "Espaço mala mão 10 kg + pessoal", priority: "must" },
    ],
  },
];

/** Locais — must vs se der. */
export const places: { group: string; items: ListItem[] }[] = [
  {
    group: "Parques (já no calendário)",
    items: [
      { id: "p1", title: "Magic Kingdom", where: "25/01", priority: "must" },
      { id: "p2", title: "Hollywood Studios", where: "27/01", priority: "must" },
      { id: "p3", title: "Animal Kingdom", where: "29/01", priority: "must" },
      { id: "p4", title: "Universal Park-to-Park", where: "31/01 e 03/02", priority: "must" },
      { id: "p5", title: "Epic Universe", where: "02/02", priority: "must" },
    ],
  },
  {
    group: "Miami",
    items: [
      { id: "p6", title: "Praia / área Collins", priority: "must", note: "Ritmo leve pós-voo" },
      { id: "p7", title: "Lincoln Road / caminhada", priority: "nice" },
      { id: "p8", title: "Wynwood / vista baía", priority: "nice" },
    ],
  },
  {
    group: "Orlando (fora do parque)",
    items: [
      { id: "p9", title: "Outlet (1 meia-tarde)", priority: "nice", where: "Dia de folga" },
      { id: "p10", title: "Piscina hotel (recuperação)", priority: "must" },
    ],
  },
];

/** URLs importantes — oficiais / do board. */
export const links: LinkItem[] = [
  {
    id: "l1",
    title: "Este board",
    url: "https://blackexchange.github.io/disney/",
    group: "Viagem",
  },
  {
    id: "l2",
    title: "Copa My Trips",
    url: "https://mytrips.copaair.com/",
    group: "Voos",
  },
  {
    id: "l2b",
    title: "Copa Club (regras / Single-Visit)",
    url: "https://www.copaair.com/pt-br/descubra-copa-airlines/experiencia-no-aeroporto/copa-club/",
    group: "Voos",
    note: "PTY escala ida 6h07 · ~USD 40–50/pax",
  },
  {
    id: "l2c",
    title: "The Lounge PTY T2",
    url: "https://www.prioritypass.com/lounges/panama/tocumen-international/pty6-the-lounge",
    group: "Voos",
    note: "Day pass ~USD 38 · 24h",
  },
  {
    id: "l3",
    title: "Copa Check-in / bagagem",
    url: "https://www.copaair.com/",
    group: "Voos",
  },
  {
    id: "l4",
    title: "Smiles",
    url: "https://www.smiles.com.br/",
    group: "Voos",
  },
  {
    id: "l5",
    title: "My Disney Experience",
    url: "https://disneyworld.disney.go.com/login/",
    group: "Parques",
  },
  {
    id: "l6",
    title: "Universal Orlando",
    url: "https://www.universalorlando.com/",
    group: "Parques",
  },
  {
    id: "l7",
    title: "Alamo",
    url: "https://www.alamo.com/",
    group: "Carro",
    note: "Retirada MIA",
  },
  {
    id: "l8",
    title: "Google Maps",
    url: "https://maps.google.com/",
    group: "Mapas",
  },
];
