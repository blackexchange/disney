export const ops = {
  flights: [
    {
      id: "out",
      label: "Ida",
      summary: "SSA → MIA (via PTY)",
      when: "19/01/2027",
      legs: [
        { text: "SSA 01:30 → PTY 06:26 · ~7h (confirmar bilhete)" },
        { text: "PTY → MIA ~11:26 · conexão ~1h50" },
      ],
      notes: ["Economy Saver · 1 mala 23 kg", "Dormir no voo longo SSA→PTY"],
    },
    {
      id: "ret",
      label: "Volta",
      summary: "MCO → SSA (via PTY)",
      when: "05/02/2027",
      legs: [
        { text: "MCO 10:52 CM239 → PTY 14:22" },
        { text: "PTY 15:34 CM752 → SSA 00:30+1 · conexão 1h12" },
      ],
      notes: [
        "Economy Basic · 0 mala inclusa",
        "Pré-pagar mala no Web Check-in (~72h)",
        "Banheiro no 1º voo antes de PTY",
      ],
    },
  ],
  hotels: [
    {
      id: "miami",
      name: "Collins (Miami)",
      checkIn: "19/01",
      checkOut: "23/01",
      city: "Miami Beach",
    },
    {
      id: "orlando",
      name: "Magic Moments",
      checkIn: "23/01",
      checkOut: "30/01",
      city: "Orlando",
    },
    {
      id: "universal",
      name: "Endless Summer Surfside",
      checkIn: "30/01",
      checkOut: "05/02",
      city: "Universal / Orlando",
    },
  ],
  car: {
    provider: "Alamo",
    pickup: "MIA na chegada",
    note: "Já reservado",
  },
  reminders: [
    "Pré-pagar mala da volta no WCI Copa (~72h antes)",
    "Documentos: passaportes + ESTA/visto se aplicável",
    "Ingressos Disney + Universal já comprados",
  ],
};
