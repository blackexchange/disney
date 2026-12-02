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
  statusColor: "green" | "yellow" | "red";
  blocks: { id: string; label: string; startApprox: string; anchors: string[] }[];
  must: DayItem[];
  optional: DayItem[];
  logistics: string[];
  energy: string[];
  rainPlan: string;
};

/** Seed local até PocketBase. Em produção: fetch da API. */
export const days: Day[] = [
  {
    date: "2027-01-25",
    title: "Magic Kingdom",
    place: "Walt Disney World",
    statusColor: "yellow",
    blocks: [
      { id: "morning", label: "Manhã", startApprox: "08:30", anchors: ["Saída hotel", "Rope drop"] },
      { id: "afternoon", label: "Tarde", startApprox: "13:00", anchors: ["Fantasyland"] },
      { id: "evening", label: "Noite", startApprox: "19:00", anchors: ["Fogos se energia"] },
    ],
    must: [
      {
        id: "m1",
        title: "Seven Dwarfs Mine Train",
        blockId: "morning",
        detail: "Prioridade cedo. Verificar altura da criança.",
      },
      {
        id: "m2",
        title: "Space Mountain",
        blockId: "morning",
        detail: "Se fila alta, deixar para depois ou pular.",
      },
      {
        id: "m3",
        title: "Haunted Mansion",
        blockId: "afternoon",
        detail: "Boa pausa na sombra / fila coberta.",
      },
    ],
    optional: [{ id: "o1", title: "Encanto meet", blockId: "afternoon" }],
    logistics: ["Transporte hotel → MK", "Ingresso Disney 3 dias"],
    energy: ["Snack ~11h", "Pausa sombra", "Volta se exaustão"],
    rainPlan: "Shows indoor / lojas Main Street",
  },
  {
    date: "2027-02-05",
    title: "Volta — voo MCO",
    place: "Orlando → Salvador",
    statusColor: "red",
    blocks: [
      { id: "morning", label: "Manhã", startApprox: "07:00", anchors: ["Hotel → MCO"] },
      { id: "afternoon", label: "Tarde", startApprox: "10:52", anchors: ["CM239 → PTY"] },
      { id: "evening", label: "Noite", startApprox: "15:34", anchors: ["CM752 → SSA 00:30+1"] },
    ],
    must: [
      {
        id: "m1",
        title: "Check-in + mala pré-paga",
        blockId: "morning",
        detail: "Economy Basic: pré-pagar no WCI (~72h). Banheiro hotel + aeroporto.",
      },
    ],
    optional: [],
    logistics: ["Conexão PTY 1h12", "Banheiro no 1º voo antes de pousar"],
    energy: ["Café leve no hotel", "Dormir no PTY→SSA"],
    rainPlan: "—",
  },
];

export function getDay(date: string) {
  return days.find((d) => d.date === date);
}
