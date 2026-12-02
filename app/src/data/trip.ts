export const trip = {
  id: "florida-2027-family",
  title: "Flórida Família",
  subtitle: "Miami + Orlando",
  dateStart: "2027-01-19",
  dateEnd: "2027-02-05",
  locale: "pt-BR",
  travelers: ["Rodney", "Lucileide", "Dominique (8)"],
  tickets: {
    disney: "3 dias Disney",
    universal: "2 Park-to-Park + 1 Epic Universe",
  },
};

export function formatDateBr(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  });
}
