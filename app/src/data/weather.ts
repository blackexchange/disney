/** Médias NOAA 1991–2020 — não é previsão do dia (viagem em 2027). */
export type WeatherIcon = "sun" | "cloud-sun" | "cloud" | "rain";

export type WeatherSnap = {
  label: string;
  highC: number;
  lowC: number;
  rainChancePct: number;
  tip: string;
  source: string;
  icon: WeatherIcon;
};

function iconForRain(pct: number): WeatherIcon {
  if (pct >= 35) return "rain";
  if (pct >= 22) return "cloud";
  if (pct >= 15) return "cloud-sun";
  return "sun";
}

const miamiJan: WeatherSnap = {
  label: "Miami · típico jan",
  highC: 23,
  lowC: 16,
  rainChancePct: 21,
  tip: "Ameno; brisa. Leve casaco à noite.",
  source: "NOAA Miami Beach",
  icon: iconForRain(21),
};

const miamiFeb: WeatherSnap = {
  label: "Miami · típico fev",
  highC: 24,
  lowC: 17,
  rainChancePct: 19,
  tip: "Pouco mais quente que jan; chuva rara.",
  source: "NOAA Miami Beach",
  icon: iconForRain(19),
};

const orlandoJan: WeatherSnap = {
  label: "Orlando · típico jan",
  highC: 22,
  lowC: 10,
  rainChancePct: 23,
  tip: "Manhã fria no parque — casaco leve. Tarde agradável.",
  source: "NOAA Orlando Intl",
  icon: iconForRain(23),
};

const orlandoFeb: WeatherSnap = {
  label: "Orlando · típico fev",
  highC: 24,
  lowC: 11,
  rainChancePct: 23,
  tip: "Noites frescas; dia bom para filas ao ar livre.",
  source: "NOAA Orlando Intl",
  icon: iconForRain(23),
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

/** SVG inline (sem rede) para cards e lista. */
export function weatherIconSvg(icon: WeatherIcon, size = 28): string {
  const common = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
  switch (icon) {
    case "sun":
      return `<svg ${common}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`;
    case "cloud-sun":
      return `<svg ${common}><path d="M12 4v1.5M7.5 6.2l1 1M16.5 6.2l-1 1M5.5 11H4"/><circle cx="11" cy="9" r="2.6"/><path d="M7.5 19h8.2a3.3 3.3 0 0 0 .4-6.6 4.2 4.2 0 0 0-7.9 1.2A2.9 2.9 0 0 0 7.5 19z"/></svg>`;
    case "cloud":
      return `<svg ${common}><path d="M7 19h9a3.5 3.5 0 0 0 .5-7 4.5 4.5 0 0 0-8.5 1.4A3 3 0 0 0 7 19z"/></svg>`;
    case "rain":
      return `<svg ${common}><path d="M7 16h9a3.5 3.5 0 0 0 .5-7 4.5 4.5 0 0 0-8.5 1.4A3 3 0 0 0 7 16z"/><path d="M9 18.5v2M12 18v2.5M15 18.5v2"/></svg>`;
  }
}

export function weatherIconLabel(icon: WeatherIcon): string {
  switch (icon) {
    case "sun":
      return "Sol";
    case "cloud-sun":
      return "Sol e nuvens";
    case "cloud":
      return "Nublado";
    case "rain":
      return "Chuva";
  }
}
