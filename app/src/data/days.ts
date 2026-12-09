export type DayItem = {
  id: string;
  title: string;
  blockId: string;
  detail?: string;
};

export type Day = {
  date: string;
  title: string;
  place: string;
  city: "miami" | "orlando" | "travel";
  statusColor: "green" | "yellow" | "red";
  hotelId?: string;
  blocks: { id: string; label: string; startApprox: string; anchors: string[] }[];
  must: DayItem[];
  optional: DayItem[];
  logistics: string[];
  energy: string[];
  rainPlan: string;
};

const b = (
  id: string,
  label: string,
  startApprox: string,
  anchors: string[],
) => ({ id, label, startApprox, anchors });

/** Fonte oficial estática — editar aqui + build + replace site. */
export const days: Day[] = [
  {
    date: "2027-01-19",
    title: "Chegada Miami",
    place: "SSA → PTY → MIA · Collins",
    city: "travel",
    statusColor: "red",
    hotelId: "miami",
    blocks: [
      b("morning", "Madrugada", "01:30", [
        "CM753 SSA → PTY",
        "Dormir no voo longo (~6h56)",
      ]),
      b("afternoon", "Escala PTY", "06:26", [
        "Chegada 06:26 · saída CM485 12:33",
        "Escala 6h07 — sala VIP ou descanso airside",
      ]),
      b("evening", "Tarde/noite MIA", "15:39", [
        "CM485 pouso MIA 15:39",
        "Alamo + Hotel Collins",
      ]),
    ],
    must: [
      {
        id: "m1",
        title: "Escala PTY 6h07",
        blockId: "afternoon",
        detail:
          "CM753 06:26 → CM485 12:33. Opções VIP: Copa Club T2 (Single-Visit ~USD 40–50/pax) ou The Lounge T2 (~USD 38; <12 costuma grátis). Sem VIP: food court. Ver Ops.",
      },
      {
        id: "m2",
        title: "Retirar carro Alamo",
        blockId: "evening",
        detail: "Após pouso ~15:39. Conferir seguro/tanque (cheio-cheio). Registrar a placa no SunPass (Toll-by-Plate, ref. 1-17122703288).",
      },
      {
        id: "m3",
        title: "Check-in Collins",
        blockId: "evening",
        detail: "Chegada tarde — jantar leve e dormir cedo FL.",
      },
    ],
    optional: [
      {
        id: "o1",
        title: "Copa Club T2 (portão ~208)",
        blockId: "afternoon",
        detail:
          "Single-Visit até ~4h antes do CM485 (~08:33). Priority Pass até ~5h (~07:33).",
      },
      {
        id: "o2",
        title: "The Lounge T2 (área 204)",
        blockId: "afternoon",
        detail: "24h · day pass ~USD 38. Sair ~1h antes do embarque.",
      },
    ],
    logistics: [
      "ASF0EZ · CM753 + CM485",
      "Economy Saver · 1 mala 23 kg",
      "Sala VIP: ver Ops → Lounges PTY",
    ],
    energy: [
      "Água no avião",
      "Banheiro antes de cada embarque",
      "Café leve em PTY se sem VIP",
    ],
    rainPlan: "Tudo indoor (aeroporto)",
  },
  {
    date: "2027-01-20",
    title: "Miami — ritmo leve",
    place: "Miami Beach",
    city: "miami",
    statusColor: "green",
    hotelId: "miami",
    blocks: [
      b("morning", "Manhã", "09:00", ["Café", "Praia / caminhada"]),
      b("afternoon", "Tarde", "14:00", ["Passeio flex", "Mercado/compras leves"]),
      b("evening", "Noite", "19:00", ["Jantar", "Cedo se jet lag"]),
    ],
    must: [
      {
        id: "m1",
        title: "Não forçar parque",
        blockId: "morning",
        detail: "Dia de adaptação. Criança no ritmo dela.",
      },
    ],
    optional: [
      { id: "o1", title: "Lincoln Road / área hotel", blockId: "afternoon" },
    ],
    logistics: ["Carro ou a pé perto do hotel"],
    energy: ["Protetor", "Água", "Sombra meio-dia"],
    rainPlan: "Shopping / hotel",
  },
  {
    date: "2027-01-21",
    title: "Miami — cidade",
    place: "Miami",
    city: "miami",
    statusColor: "green",
    hotelId: "miami",
    blocks: [
      b("morning", "Manhã", "09:30", ["Passeio escolhido"]),
      b("afternoon", "Tarde", "14:00", ["Descanso / piscina"]),
      b("evening", "Noite", "19:00", ["Jantar"]),
    ],
    must: [
      {
        id: "m1",
        title: "1 bloco forte só",
        blockId: "morning",
        detail: "Manhã ativa ou tarde — não os dois longos.",
      },
    ],
    optional: [
      { id: "o1", title: "Wynwood / Vista Bay", blockId: "morning" },
      { id: "o2", title: "Compras pontuais", blockId: "afternoon" },
    ],
    logistics: ["Estacionamento pago se centro"],
    energy: ["Lanche no carro", "Volta hotel se calor"],
    rainPlan: "Indoor / adiar passeio",
  },
  {
    date: "2027-01-22",
    title: "Miami — folga pré-Orlando",
    place: "Miami Beach",
    city: "miami",
    statusColor: "green",
    hotelId: "miami",
    blocks: [
      b("morning", "Manhã", "09:00", ["Livre / praia"]),
      b("afternoon", "Tarde", "15:00", ["Malas parciais"]),
      b("evening", "Noite", "19:00", ["Jantar cedo"]),
    ],
    must: [
      {
        id: "m1",
        title: "Organizar malas",
        blockId: "afternoon",
        detail: "Checkout amanhã → Orlando. Documentos e remédios à mão.",
      },
    ],
    optional: [],
    logistics: ["Checkout 23/01"],
    energy: ["Dia calmo"],
    rainPlan: "Hotel",
  },
  {
    date: "2027-01-23",
    title: "Transfer → Orlando",
    place: "Miami → Magic Moments",
    city: "travel",
    statusColor: "yellow",
    hotelId: "orlando",
    blocks: [
      b("morning", "Manhã", "09:00", ["Checkout Collins", "Estrada"]),
      b("afternoon", "Tarde", "14:00", ["Check-in Magic Moments"]),
      b("evening", "Noite", "19:00", ["Mercado / jantar", "Cedo"]),
    ],
    must: [
      {
        id: "m1",
        title: "Chegar com luz",
        blockId: "afternoon",
        detail: "Paradas snack. Criança: tablet + pausa banheiro.",
      },
    ],
    optional: [
      { id: "o1", title: "Parada outlet se energia", blockId: "afternoon" },
    ],
    logistics: ["~3,5–4,5 h de carro conforme trânsito"],
    energy: ["Água / snacks no carro"],
    rainPlan: "Dirigir com calma; sem outlet",
  },
  {
    date: "2027-01-24",
    title: "Orlando — prep Disney",
    place: "Magic Moments",
    city: "orlando",
    statusColor: "green",
    hotelId: "orlando",
    blocks: [
      b("morning", "Manhã", "09:00", ["Café", "Piscina / livre"]),
      b("afternoon", "Tarde", "15:00", ["App Disney / plano MK"]),
      b("evening", "Noite", "20:00", ["Dormir cedo — MK amanhã"]),
    ],
    must: [
      {
        id: "m1",
        title: "Revisar ingresso + app",
        blockId: "afternoon",
        detail: "Confirmar park reservation / LL se for usar. Saída cedo amanhã.",
      },
    ],
    optional: [],
    logistics: ["3 dias Disney: 25 MK · 27 HS · 29 AK"],
    energy: ["Poupar pernas"],
    rainPlan: "Hotel",
  },
  {
    date: "2027-01-25",
    title: "Magic Kingdom",
    place: "Walt Disney World",
    city: "orlando",
    statusColor: "yellow",
    hotelId: "orlando",
    blocks: [
      b("morning", "Manhã", "08:00", ["Saída hotel", "Rope drop MK"]),
      b("afternoon", "Tarde", "13:00", ["Fantasyland / pausa"]),
      b("evening", "Noite", "19:00", ["Fogos se energia"]),
    ],
    must: [
      {
        id: "m1",
        title: "Seven Dwarfs Mine Train",
        blockId: "morning",
        detail: "Prioridade cedo. Altura da criança.",
      },
      {
        id: "m2",
        title: "Space Mountain / Tomorrowland",
        blockId: "morning",
        detail: "Se fila alta, adiar ou pular.",
      },
      {
        id: "m3",
        title: "Haunted Mansion",
        blockId: "afternoon",
        detail: "Fila coberta — bom no calor.",
      },
    ],
    optional: [
      { id: "o1", title: "Encanto / meets", blockId: "afternoon" },
      { id: "o2", title: "Fogos", blockId: "evening" },
    ],
    logistics: ["Estacionar / transporte", "Ingresso dia 1/3"],
    energy: ["Snack ~11h", "Sombra", "Volta se exaustão"],
    rainPlan: "Shows indoor / Main Street lojas",
  },
  {
    date: "2027-01-26",
    title: "Folga pós-MK",
    place: "Magic Moments",
    city: "orlando",
    statusColor: "green",
    hotelId: "orlando",
    blocks: [
      b("morning", "Manhã", "09:30", ["Acordar tarde", "Piscina"]),
      b("afternoon", "Tarde", "15:00", ["Compras leves / lavanderia"]),
      b("evening", "Noite", "20:00", ["Cedo — HS amanhã"]),
    ],
    must: [
      {
        id: "m1",
        title: "Recuperar pernas",
        blockId: "morning",
        detail: "Sem parque. HS em 27/01.",
      },
    ],
    optional: [
      { id: "o1", title: "Outlet curto", blockId: "afternoon" },
    ],
    logistics: [],
    energy: ["Hidratação", "Sono"],
    rainPlan: "Hotel",
  },
  {
    date: "2027-01-27",
    title: "Hollywood Studios",
    place: "Walt Disney World",
    city: "orlando",
    statusColor: "yellow",
    hotelId: "orlando",
    blocks: [
      b("morning", "Manhã", "08:00", ["Rope drop", "Galaxy's Edge / Toy Story"]),
      b("afternoon", "Tarde", "13:00", ["Shows / pausa"]),
      b("evening", "Noite", "18:30", ["Tower / fantasia se energia"]),
    ],
    must: [
      {
        id: "m1",
        title: "Slinky Dog ou Rise (se prioridade)",
        blockId: "morning",
        detail: "Escolher 1 cabeça de fila. Rise exige estratégia/LL.",
      },
      {
        id: "m2",
        title: "Toy Story Mania",
        blockId: "morning",
        detail: "Bom para a criança.",
      },
      {
        id: "m3",
        title: "Show indoor",
        blockId: "afternoon",
        detail: "Indiana Jones / Beauty — descanso sentado.",
      },
    ],
    optional: [
      { id: "o1", title: "Mickey & Minnie's Runaway Railway", blockId: "afternoon" },
    ],
    logistics: ["Ingresso dia 2/3"],
    energy: ["Snack", "Sombra Galaxy's Edge"],
    rainPlan: "Shows cobertos",
  },
  {
    date: "2027-01-28",
    title: "Folga / compras",
    place: "Orlando",
    city: "orlando",
    statusColor: "green",
    hotelId: "orlando",
    blocks: [
      b("morning", "Manhã", "10:00", ["Livre"]),
      b("afternoon", "Tarde", "14:00", ["Outlet ou descanso"]),
      b("evening", "Noite", "20:00", ["Cedo — AK amanhã"]),
    ],
    must: [
      {
        id: "m1",
        title: "Não lotar o dia",
        blockId: "afternoon",
        detail: "AK 29/01 pede perna. Máx. 1 saída longa.",
      },
    ],
    optional: [
      { id: "o1", title: "Premium Outlets", blockId: "afternoon" },
    ],
    logistics: [],
    energy: ["Poupar"],
    rainPlan: "Hotel / mall",
  },
  {
    date: "2027-01-29",
    title: "Animal Kingdom",
    place: "Walt Disney World",
    city: "orlando",
    statusColor: "yellow",
    hotelId: "orlando",
    blocks: [
      b("morning", "Manhã", "08:00", ["Rope drop", "Pandora / Everest"]),
      b("afternoon", "Tarde", "13:00", ["Safari / Ásia"]),
      b("evening", "Noite", "17:30", ["Saída antes do pico de cansaço"]),
    ],
    must: [
      {
        id: "m1",
        title: "Avatar Flight of Passage",
        blockId: "morning",
        detail: "Fila longa — cedo ou LL.",
      },
      {
        id: "m2",
        title: "Kilimanjaro Safari",
        blockId: "morning",
        detail: "Melhor de manhã (animais).",
      },
      {
        id: "m3",
        title: "Expedition Everest",
        blockId: "afternoon",
        detail: "Se a criança topar; senão Na'vi River.",
      },
    ],
    optional: [
      { id: "o1", title: "Festival of the Lion King", blockId: "afternoon" },
    ],
    logistics: ["Ingresso dia 3/3", "Muito sol — chapéu"],
    energy: ["Água extra", "Pausa sombra"],
    rainPlan: "Shows / Discovery Island",
  },
  {
    date: "2027-01-30",
    title: "Mudança Surfside",
    place: "Magic Moments → Endless Summer",
    city: "travel",
    statusColor: "yellow",
    hotelId: "universal",
    blocks: [
      b("morning", "Manhã", "09:00", ["Checkout Magic Moments"]),
      b("afternoon", "Tarde", "14:00", ["Check-in Surfside", "Piscina"]),
      b("evening", "Noite", "20:00", ["Plano Universal amanhã"]),
    ],
    must: [
      {
        id: "m1",
        title: "Troca de hotel",
        blockId: "afternoon",
        detail: "Endless Summer Surfside. Revisar app Universal / Express se houver.",
      },
    ],
    optional: [],
    logistics: ["Curta distância de carro"],
    energy: ["Dia intermediário"],
    rainPlan: "Hotel",
  },
  {
    date: "2027-01-31",
    title: "Universal Park-to-Park",
    place: "Universal Orlando",
    city: "orlando",
    statusColor: "yellow",
    hotelId: "universal",
    blocks: [
      b("morning", "Manhã", "08:00", ["Studios ou Islands — rope drop"]),
      b("afternoon", "Tarde", "13:00", ["Troca de parque via P2P"]),
      b("evening", "Noite", "18:00", ["Volta Surfside"]),
    ],
    must: [
      {
        id: "m1",
        title: "1 ícone por parque",
        blockId: "morning",
        detail: "Ex.: Velocicoaster ou Mario — escolher com a criança antes.",
      },
      {
        id: "m2",
        title: "Usar P2P com intenção",
        blockId: "afternoon",
        detail: "Não cruzar toda hora. Um salto Studios↔IOA.",
      },
    ],
    optional: [
      { id: "o1", title: "Minion / Jurassic se energia", blockId: "afternoon" },
    ],
    logistics: ["Ingresso P2P dia 1", "Early se hóspede Universal"],
    energy: ["Snack", "Sombra"],
    rainPlan: "Indoor / filas cobertas",
  },
  {
    date: "2027-02-01",
    title: "Folga Universal",
    place: "Surfside",
    city: "orlando",
    statusColor: "green",
    hotelId: "universal",
    blocks: [
      b("morning", "Manhã", "10:00", ["Piscina / dormir"]),
      b("afternoon", "Tarde", "15:00", ["Livre"]),
      b("evening", "Noite", "20:00", ["Cedo — Epic amanhã"]),
    ],
    must: [
      {
        id: "m1",
        title: "Recuperar para Epic",
        blockId: "morning",
        detail: "Epic Universe 02/02. Dia sem parque.",
      },
    ],
    optional: [],
    logistics: [],
    energy: ["Sono"],
    rainPlan: "Hotel",
  },
  {
    date: "2027-02-02",
    title: "Epic Universe",
    place: "Universal Epic",
    city: "orlando",
    statusColor: "yellow",
    hotelId: "universal",
    blocks: [
      b("morning", "Manhã", "08:00", ["Chegada cedo", "Prioridades do dia"]),
      b("afternoon", "Tarde", "13:00", ["2º bloco de lands"]),
      b("evening", "Noite", "18:00", ["Saída controlada"]),
    ],
    must: [
      {
        id: "m1",
        title: "Lista Must ≤3 no app",
        blockId: "morning",
        detail: "Epic satura rápido. Fixar 3 must antes de entrar.",
      },
      {
        id: "m2",
        title: "Pausa comida sentada",
        blockId: "afternoon",
        detail: "Obrigatório com criança.",
      },
    ],
    optional: [
      { id: "o1", title: "Land extra se fila ok", blockId: "afternoon" },
    ],
    logistics: ["Ingresso Epic", "Transporte Surfside→Epic", "Compra da mala da volta abre hoje 12:52 (Bahia) · R$398,53/pax"],
    energy: ["Água", "Banheiro a cada bloco"],
    rainPlan: "Indoor das lands",
  },
  {
    date: "2027-02-03",
    title: "Universal P2P curto",
    place: "Universal Orlando",
    city: "orlando",
    statusColor: "yellow",
    hotelId: "universal",
    blocks: [
      b("morning", "Manhã", "09:00", ["Só o que faltou"]),
      b("afternoon", "Tarde", "14:00", ["Volta cedo ao hotel"]),
      b("evening", "Noite", "19:00", ["Jantar leve"]),
    ],
    must: [
      {
        id: "m1",
        title: "Fechar pendências P2P",
        blockId: "morning",
        detail: "Dia curto. Sem FOMO — top 2 atrações.",
      },
    ],
    optional: [],
    logistics: ["P2P dia 2"],
    energy: ["Não estourar"],
    rainPlan: "Encurtar ainda mais",
  },
  {
    date: "2027-02-04",
    title: "Prep volta",
    place: "Surfside",
    city: "orlando",
    statusColor: "green",
    hotelId: "universal",
    blocks: [
      b("morning", "Manhã", "10:00", ["Malas", "Compras últimas"]),
      b("afternoon", "Tarde", "15:00", ["Conferir WCI / mala paga"]),
      b("evening", "Noite", "21:00", ["Dormir cedo — voo amanhã"]),
    ],
    must: [
      {
        id: "m1",
        title: "Web Check-in + mala",
        blockId: "afternoon",
        detail: "Basic: pagar despachada se ainda não (compra abriu 02/02 · R$398,53/pax). Web check-in abre hoje 12:52 (Bahia) — tentar assentos junto à Dominique no CM239 (ela está na 22F).",
      },
      {
        id: "m2",
        title: "Documentos na mão",
        blockId: "evening",
        detail: "Passaportes, boarding pass, carro devolução se aplicável.",
      },
    ],
    optional: [],
    logistics: ["MCO amanhã 10:52 · Terminal C nível 2 · portões C240–C245"],
    energy: ["Sem parque"],
    rainPlan: "—",
  },
  {
    date: "2027-02-05",
    title: "Volta — voo MCO",
    place: "MCO → SSA",
    city: "travel",
    statusColor: "red",
    hotelId: "universal",
    blocks: [
      b("morning", "Manhã", "07:00", [
        "Sair do Surfside ~07:00",
        "Devolver Alamo na Garagem C nível C1 (tanque cheio)",
        "Check-in Copa Terminal C nível 2 + bagagem",
        "Segurança ~08:30",
        "Plaza Premium ~09:00–10:00 (opcional)",
        "Portão ~10:15 · CM239 10:52",
      ]),
      b("afternoon", "Tarde", "10:52", ["CM239 → PTY", "Conexão 1h12"]),
      b("evening", "Noite", "15:34", ["CM752 → SSA 00:30+1", "Dormir no voo"]),
    ],
    must: [
      {
        id: "m1",
        title: "Banheiro hotel + MCO",
        blockId: "morning",
        detail: "No CM239: banheiro 20–30 min antes de PTY.",
      },
      {
        id: "m2",
        title: "Conexão direta ao portão",
        blockId: "afternoon",
        detail: "Sem food court longo em Tocumen.",
      },
      {
        id: "m3",
        title: "Devolver Alamo + Terminal C",
        blockId: "morning",
        detail: "Garagem C nível C1 · tanque cheio. Copa Terminal C nível 2 · portões C240–C245.",
      },
    ],
    optional: [],
    logistics: ["Economy Basic · 0 mala inclusa (a menos que comprada)", "MCO Terminal C · portões C240–C245", "Mão 10 kg + pessoal"],
    energy: ["Café leve hotel", "Dormir PTY→SSA"],
    rainPlan: "—",
  },
];

export function getDay(date: string) {
  return days.find((d) => d.date === date);
}

export function getTodayIso(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function pickFocusDate(now = new Date()) {
  const iso = getTodayIso(now);
  if (iso < days[0].date) return days[0].date;
  if (iso > days[days.length - 1].date) return days[days.length - 1].date;
  return getDay(iso)?.date ?? days.find((d) => d.date >= iso)?.date ?? days[0].date;
}
