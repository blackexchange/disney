/** Médias NOAA 1991–2020 — não é previsão do dia (viagem em 2027). */
export type WeatherSnap = {
  label: string;
  highC: number;
  lowC: number;
  rainChancePct: number;
  tip: string;
  source: string;
};

const miamiJan: WeatherSnap = {
  label: "Miami · típico jan",
  highC: 23,
  lowC: 16,
  rainChancePct: 21,
  tip: "Ameno; brisa. Leve casaco à noite.",
  source: "NOAA Miami Beach",
};

const miamiFeb: WeatherSnap = {
  label: "Miami · típico fev",
  highC: 24,
  lowC: 17,
  rainChancePct: 19,
  tip: "Pouco mais quente que jan; chuva rara.",
  source: "NOAA Miami Beach",
};

const orlandoJan: WeatherSnap = {
  label: "Orlando · típico jan",
  highC: 22,
  lowC: 10,
  rainChancePct: 23,
  tip: "Manhã fria no parque — casaco leve. Tarde agradável.",
  source: "NOAA Orlando Intl",
};

const orlandoFeb: WeatherSnap = {
  label: "Orlando · típico fev",
  highC: 24,
  lowC: 11,
  rainChancePct: 23,
  tip: "Noites frescas; dia bom para filas ao ar livre.",
  source: "NOAA Orlando Intl",
};

export function weatherFor(date: string, city: "miami" | "orlando" | "travel"): WeatherSnap {
  const month = date.slice(5, 7);
  const place =
    city === "travel"
      ? date <= "2027-01-22"
        ? "miami"
        : "orlando"
      : city;

  if (place === "miami") {
    return month === "02" ? miamiFeb : miamiJan;
  }
  return month === "02" ? orlandoFeb : orlandoJan;
}

export function weatherLine(w: WeatherSnap): string {
  return `${w.highC}°/${w.lowC}°C · chuva ~${w.rainChancePct}%`;
}
